import { fireEvent, render, screen } from "@testing-library/react";
import AddUserForm from "../AddUserForm";
import { createUser } from "../../../services/userService";

jest.mock("../../../services/api", () => ({ errorMessage: (e, text) => text }));
jest.mock("../../../services/userService", () => ({ createUser: jest.fn() }));

test("creates a company with the fields expected by the API", async () => {
  createUser.mockImplementation(async () => ({ data: { message: "Created" } }));
  render(<AddUserForm />);

  fireEvent.mouseDown(screen.getByRole("combobox"));
  fireEvent.click(screen.getByRole("option", { name: "company" }));
  const fill = (label, value) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  fill(/company name/i, "Acme");
  fill(/phone/i, "123");
  fill(/email/i, "hr@acme.test");
  fill(/country/i, "Tunisia");
  fill(/password/i, "long-password");
  fireEvent.click(screen.getByRole("button", { name: /add user/i }));

  expect(await screen.findByText("Created")).toBeInTheDocument();
  expect(createUser).toHaveBeenCalledWith({
    role: "company",
    name: "Acme",
    phoneNumber: "123",
    email: "hr@acme.test",
    country: "Tunisia",
    password: "long-password",
  });
});
