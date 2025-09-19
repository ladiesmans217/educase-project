export const Heading = ({ content }: { content: string | React.ReactNode }) => {
  return (
    <h1 className="text-neutral-900 w-full text-[28px] font-bold leading-[1.3]">
      {content}
    </h1>
  );
};
