import * as bcrypt from "bcryptjs";
import users from "../models/users";
import Project from "../models/project";
import Task from "../models/task";
import { signToken } from "../auth/token";

// Función para comparar ObjectId con seguridad
const idEquals = (a, b) => {
  return a?.toString() === b?.toString();
};

export const resolvers = {

  Project: {
    tasks: async (parent) => {
      return Task.find({ projectId: parent.id });
    }
  },

  Task: {
    assignedTo: async (parent) => {
      if (!parent.assignedTo) return null;
      return users.findById(parent.assignedTo);
    }
  },

  Query: {

    users: () => users.find(),

    myProjects: async (_, __, { user }) => {
      if (!user) throw new Error("No autenticado.");

      return Project.find({
        $or: [
          { owner: user._id },
          { members: user._id }
        ]
      })
      .populate("owner")
      .populate("members");
    },

    projectDetails: async (_, { projectId }, { user }) => {
      if (!user) throw new Error("No autenticado.");

      return Project.findById(projectId)
        .populate("owner")
        .populate("members");
    }
  },

  Mutation: {

    register: async (_, { input }) => {
      const hashed = await bcrypt.hash(input.password, 10);

      const user = await users.create({
        username: input.username,
        email: input.email,
        password: hashed
      });

      return { token: signToken(user), user };
    },

    login: async (_, { input }) => {
      const user = await users.findOne({ email: input.email });
      if (!user) throw new Error("Usuario no encontrado.");

      const valid = await bcrypt.compare(input.password, user.password);
      if (!valid) throw new Error("Contraseña incorrecta.");

      return { token: signToken(user), user };
    },

    createProject: async (_, { input }, { user }) => {
      if (!user) throw new Error("No autenticado.");

      return Project.create({
        ...input,
        owner: user._id,
        members: []
      });
    },

    updateProject: async (_, { id, input }, { user }) => {
      const project = await Project.findById(id);
      if (!project) throw new Error("Proyecto no encontrado.");

      if (!idEquals(project.owner, user._id))
        throw new Error("No tienes permisos.");

      return Project.findByIdAndUpdate(id, input, { new: true });
    },

    addMember: async (_, { projectId, userId }, { user }) => {
      const project = await Project.findById(projectId);
      if (!project) throw new Error("Proyecto no encontrado.");

      if (!idEquals(project.owner, user._id))
        throw new Error("Solo el owner puede añadir miembros.");

      // Evitar duplicados por si acaso
      if (!project.members.some(m => idEquals(m, userId))) {
        project.members.push(userId);
      }

      await project.save();
      return project;
    },

    createTask: async (_, { projectId, input }, { user }) => {
      const project = await Project.findById(projectId);
      if (!project) throw new Error("Proyecto no encontrado.");

      const isOwner = idEquals(project.owner, user._id);
      const isMember = project.members.some(m => idEquals(m, user._id));

      if (!isOwner && !isMember)
        throw new Error("No perteneces al proyecto.");

      return Task.create({ ...input, projectId });
    },

    updateTaskStatus: async (_, { taskId, status }) => {
      return Task.findByIdAndUpdate(taskId, { status }, { new: true });
    },

    deleteProject: async (_, { id }, { user }) => {
      const project = await Project.findById(id);
      if (!project) throw new Error("Proyecto no encontrado.");

      if (!idEquals(project.owner, user._id))
        throw new Error("No autorizado.");

      await Task.deleteMany({ projectId: id });
      await Project.findByIdAndDelete(id);

      return true;
    }
  }
};
