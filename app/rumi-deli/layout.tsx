import FooterDeli from "./_components/deli-footer";
import HeaderDeli from "./_components/deli-header";

export default function DeloLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <HeaderDeli />
      {children}
      <FooterDeli />
    </>
  );
}
