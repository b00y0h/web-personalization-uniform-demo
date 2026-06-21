import React from "react";
import {
  ComponentProps,
  UniformSlot,
  UniformSlotWrapperComponentProps,
} from "@uniformdev/canvas-react";

export type TalkListProps = ComponentProps<{
  title: string;
}>;

const TalksWrapper = ({ items }: UniformSlotWrapperComponentProps) => (
  <>
    {items.map((child, index) => (
      <div
        key={index}
        className="w-full md:w-1/3 p-6 flex flex-col flex-grow flex-shrink"
      >
        {child}
      </div>
    ))}
  </>
);

function TalkList({ title }: TalkListProps) {
  return (
    <fieldset>
      <section className="bg-white border-b py-8">
        <div className="container mx-auto flex flex-wrap pt-4 pb-12">
          <h1
            className="w-full my-2 text-5xl font-bold leading-tight text-center text-gray-800"
            dangerouslySetInnerHTML={{ __html: title }}
          />
          <UniformSlot name="talks" wrapperComponent={TalksWrapper} />
        </div>
      </section>
    </fieldset>
  );
}

export default TalkList;
