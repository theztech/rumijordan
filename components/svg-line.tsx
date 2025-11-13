export const SVGLine = ({ width = "100" }: { width?: string }) => {
  return (
    <svg
      width={width}
      height="8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute -bottom-1 left-0 w-full text-primary-500"
    >
      <path
        d="M2 6.75068C53.4722 -1.10509 368.533 2.14284 451.5 6.75085"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      ></path>
    </svg>
  );
};
