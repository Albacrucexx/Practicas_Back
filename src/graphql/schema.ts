import { gql } from "apollo-server";

export const typeDefs = gql`

  enum TaskStatus { PENDING IN_PROGRESS COMPLETED }
  enum TaskPriority { LOW MEDIUM HIGH }

  type User {
    id: ID!
    username: String!
    email: String!
    createdAt: String
  }

  type Task {
    id: ID!
    title: String!
    status: TaskStatus
    priority: TaskPriority
    dueDate: String
    assignedTo: User
  }

  type Project {
    id: ID!
    name: String!
    description: String
    startDate: String!
    endDate: String!
    owner: User!
    members: [User]
    tasks: [Task]        # CAMPO RESUELTO DINÁMICAMENTE
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  input RegisterInput {
    username: String!
    email: String!
    password: String!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input CreateProjectInput {
    name: String!
    description: String
    startDate: String!
    endDate: String!
  }

  input UpdateProjectInput {
    name: String
    description: String
  }

  input TaskInput {
    title: String!
    priority: TaskPriority
    dueDate: String
    assignedTo: ID
  }

  type Query {
    myProjects: [Project]
    projectDetails(projectId: ID!): Project
    users: [User]
  }

  type Mutation {
    register(input: RegisterInput!): AuthPayload
    login(input: LoginInput!): AuthPayload

    createProject(input: CreateProjectInput!): Project
    updateProject(id: ID!, input: UpdateProjectInput!): Project
    addMember(projectId: ID!, userId: ID!): Project

    createTask(projectId: ID!, input: TaskInput!): Task
    updateTaskStatus(taskId: ID!, status: TaskStatus!): Task
    
    deleteProject(id: ID!): Boolean
  }
`;
