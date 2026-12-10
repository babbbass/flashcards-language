import "@testing-library/jest-dom";

// Throws outside a React Server Components build; the modules under test are loaded directly
jest.mock("server-only", () => ({}));
