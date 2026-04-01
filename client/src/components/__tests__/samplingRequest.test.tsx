import { render, screen, fireEvent } from "@testing-library/react";
import SamplingRequest from "../SamplingRequest";
import { PendingRequest } from "../SamplingTab";

const mockRequest: PendingRequest = {
  id: 1,
  request: {
    method: "sampling/createMessage",
    params: {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: "What files are in the current directory?",
          },
        },
      ],
      systemPrompt: "You are a helpful file system assistant.",
      includeContext: "thisServer",
      maxTokens: 100,
    },
  },
};

describe("Form to handle sampling response", () => {
  const mockOnApprove = jest.fn();
  const mockOnReject = jest.fn();

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should call onApprove with correct text content when Approve button is clicked", () => {
    render(
      <SamplingRequest
        request={mockRequest}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /allow/i }));

    expect(mockOnApprove).toHaveBeenCalledWith(mockRequest.id);
  });

  it("should call onReject with correct request id when Reject button is clicked", () => {
    render(
      <SamplingRequest
        request={mockRequest}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Reject/i }));

    expect(mockOnReject).toHaveBeenCalledWith(mockRequest.id);
  });

  it("should disable actions while approval is in progress", () => {
    render(
      <SamplingRequest
        request={{ ...mockRequest, isApproving: true }}
        onApprove={mockOnApprove}
        onReject={mockOnReject}
      />,
    );

    expect(screen.getByRole("button", { name: /Allowing/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /Reject/i })).toBeDisabled();
  });
});
