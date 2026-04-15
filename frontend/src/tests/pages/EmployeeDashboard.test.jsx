import { render, screen, fireEvent } from "@testing-library/react";
import EmployeeDashboard from "../../pages/employee/EmployeeDashboard";

/* ✅ Mock API (not even used in this test) */
jest.mock("../../api/employeeApi", () => ({
  suggestRooms: jest.fn(),
  createBooking: jest.fn(),
}));

describe("EmployeeDashboard", () => {
  test("shows validation message when date and time are missing", () => {
    render(<EmployeeDashboard />);

    // Click Search without filling date/time
    fireEvent.click(
      screen.getByRole("button", { name: /search rooms/i })
    );

    // ✅ Minimal assertion
    expect(
      screen.getByText(/date and time are required/i)
    ).toBeTruthy();
  });
});