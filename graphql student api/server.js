const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express5");
const express = require("express");
const cors = require("cors");

const app = express();

// Student data
const students = [
    { id: "1", name: "Rahul", age: 20 },
    { id: "2", name: "Aman", age: 21 }
];

let nextId = 3;

// GraphQL Schema
const typeDefs = `#graphql

    type Student {
        id: ID!
        name: String!
        age: Int!
    }

    type Query {
        students: [Student!]!
        student(id: ID!): Student
    }

    type Mutation {
        addStudent(name: String!, age: Int!): Student!
        deleteStudent(id: ID!): Student
    }

`;

// Resolvers
const resolvers = {

    Query: {

        // Get all students
        students: () => students,

        // Get student by ID
        student: (_, args) => {
            return students.find(s => s.id === args.id);
        }
    },

    Mutation: {

        // Add a student
        addStudent: (_, args) => {

            const student = {
                id: String(nextId++),
                name: args.name,
                age: args.age
            };

            students.push(student);

            return student;
        },

        // Delete a student
        deleteStudent: (_, args) => {

            const index = students.findIndex(
                s => s.id === args.id
            );

            if (index === -1) {
                return null;
            }

            const deletedStudent = students.splice(index, 1);

            return deletedStudent[0];
        }
    }
};

// Start Server
async function startServer() {

    const server = new ApolloServer({
        typeDefs,
        resolvers
    });

    await server.start();

    app.use(
        "/graphql",
        cors(),
        express.json(),
        expressMiddleware(server)
    );

    app.listen(4000, () => {
        console.log("Server running at http://localhost:4000/graphql");
    });
}

startServer();
