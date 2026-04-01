import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import JsonView from "./JsonView";
import { PendingRequest } from "./SamplingTab";

export type SamplingRequestProps = {
  request: PendingRequest;
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
};

const SamplingRequest = ({
  onApprove,
  request,
  onReject,
}: SamplingRequestProps) => {
  return (
    <div
      data-testid="sampling-request"
      className="space-y-4 border rounded-lg p-4"
    >
      <div className="bg-gray-50 dark:bg-gray-800 dark:text-gray-100 p-2 rounded">
        <JsonView data={JSON.stringify(request.request)} />
      </div>
      {request.error && (
        <Alert variant="destructive">
          <AlertDescription>{request.error}</AlertDescription>
        </Alert>
      )}
      <div className="flex items-center gap-2">
        <Button
          type="button"
          onClick={() => onApprove(request.id)}
          disabled={request.isApproving}
        >
          {request.isApproving ? "Allowing..." : "Allow"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => onReject(request.id)}
          disabled={request.isApproving}
        >
          Reject
        </Button>
      </div>
    </div>
  );
};

export default SamplingRequest;
