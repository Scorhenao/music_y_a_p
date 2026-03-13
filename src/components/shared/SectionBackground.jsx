let sectionBackgroundStyle = {
  backgroundSize: "cover",
  backgroundPosition: "center",
  overflow: "hidden",
  color: "white",
};

export const SectionBackground = ({ backgroundColorProps, children }) => {
  return (
    <div
      style={{
        ...sectionBackgroundStyle,
        backgroundColor: backgroundColorProps,
      }}
    >
      {children}
    </div>
  );
};
