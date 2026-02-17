import { describe, it, expect } from "vitest";

// Utility validation functions extracted from form logic
const validateTaskTitle = (title: string): string | null => {
  if (!title.trim()) {
    return "Task title is required";
  }
  return null;
};

const validateEmail = (email: string): boolean => {
  return email.includes("@") && email.length > 0;
};

const validateCredentials = (email: string, password: string): boolean => {
  return email === "intern@demo.com" && password === "intern123";
};

const parseTags = (tagsInput: string): string[] => {
  return tagsInput.trim() 
    ? tagsInput.split(",").map(t => t.trim()).filter(Boolean) 
    : [];
};

describe("Form Validation", () => {
  describe("Task Title Validation", () => {
    it("should return error for empty title", () => {
      expect(validateTaskTitle("")).toBe("Task title is required");
    });

    it("should return error for whitespace-only title", () => {
      expect(validateTaskTitle("   ")).toBe("Task title is required");
    });

    it("should return null for valid title", () => {
      expect(validateTaskTitle("My Task")).toBeNull();
    });
  });

  describe("Email Validation", () => {
    it("should return false for empty email", () => {
      expect(validateEmail("")).toBe(false);
    });

    it("should return true for valid email format", () => {
      expect(validateEmail("user@example.com")).toBe(true);
    });
  });

  describe("Credentials Validation", () => {
    it("should accept valid credentials", () => {
      expect(validateCredentials("intern@demo.com", "intern123")).toBe(true);
    });

    it("should reject invalid email", () => {
      expect(validateCredentials("wrong@email.com", "intern123")).toBe(false);
    });

    it("should reject invalid password", () => {
      expect(validateCredentials("intern@demo.com", "wrongpassword")).toBe(false);
    });
  });

  describe("Tags Parsing", () => {
    it("should parse comma-separated tags", () => {
      expect(parseTags("frontend, backend, api")).toEqual(["frontend", "backend", "api"]);
    });

    it("should return empty array for empty string", () => {
      expect(parseTags("")).toEqual([]);
    });

    it("should trim whitespace from tags", () => {
      expect(parseTags("  tag1  ,  tag2  ")).toEqual(["tag1", "tag2"]);
    });

    it("should filter out empty tags", () => {
      expect(parseTags("tag1,,tag2,")).toEqual(["tag1", "tag2"]);
    });
  });
});
