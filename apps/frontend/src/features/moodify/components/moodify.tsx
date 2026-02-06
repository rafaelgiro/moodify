import { useMoodify } from "../api/useMoodify";
import { Form } from "./form";
import { Intro } from "./intro";
import { Result } from "./result";

export function Moodfiy() {
  const { mutate, data, isError, isLoading } = useMoodify();

  return (
    <div className="grid grid-cols-12 lg:h-screen">
      <div className="col-start-2 col-end-12 lg:col-end-6 flex flex-col justify-center space-y-12">
        <Intro />
        <Form onSubmit={mutate} />
      </div>
      <div className="col-start-2 lg:col-start-7 col-end-12 flex flex-col justify-center space-y-12">
        <Result reply={data?.reply} isError={isError} isLoading={isLoading} />
      </div>
    </div>
  );
}
