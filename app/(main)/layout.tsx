import { Metadata } from "next";
import MainMenu from "../components/Navigation/MainMenu";

export const metadata: Metadata = {
  title: { default: "", template: "کارآپشن - %s" },
  description:
    "مانیتور خودرو ماشین ردیاب کلاچ برقی سیستم صوتی باند کامپوننت دمپینگ کروز کنترل کنترل مدیا خدمات تخصصی برق الکترونیک خودرو ریمپ تیونینگ",
};
const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <MainMenu />
      {children}
    </div>
  );
};

export default layout;
