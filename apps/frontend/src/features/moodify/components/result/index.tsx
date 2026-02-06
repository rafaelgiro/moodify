import { cn } from "@demo/ui";

type ResultProps = {
  reply?: string;
  isLoading: boolean;
  isError: boolean;
};

function ReplyContent({ isError, isLoading, reply }: ResultProps) {
  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong :(</p>;
  if (reply) return <p>{reply}</p>;

  return "Your moodified message will appear here!";
}

export function Result(props: ResultProps) {
  const { isError, isLoading, reply } = props;

  return (
    <div
      className={cn(
        "bg-sidebar text-sidebar-foreground min-h-60 rounded-4xl p-8",
        (!reply || isLoading || isError) && "bg-muted text-muted-foreground",
      )}
    >
      <ReplyContent {...props} />
    </div>
  );
}
