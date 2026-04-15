import { render, screen, waitFor } from "@testing-library/react";
import ManagerBookings from "../../pages/manager/ManagerBookings";
import { getManagerLogs } from "../../api/managerApi";

/* ✅ Mock API */
jest.mock("../../api/managerApi", () => ({
  getManagerLogs: jest.fn(),
}));

describe("ManagerBookings", () => {
  test("renders manager booking logs", async () => {
    getManagerLogs.mockResolvedValueOnce([
      {
        roomCode: "LAB-01",
        startTime: "2024-01-10T09:00:00",
        endTime: "2024-01-10T10:00:00",
      },
    ]);

    render(<ManagerBookings />);

    // ✅ Wait for room title
    await waitFor(() => {
      expect(screen.getByText("LAB-01")).toBeTruthy();
    });

    // ✅ Date column
    expect(screen.getByText("2024-01-10")).toBeTruthy();

    // ✅ Time slot
    expect(screen.getByText("09:00 - 10:00")).toBeTruthy();
  });
});
