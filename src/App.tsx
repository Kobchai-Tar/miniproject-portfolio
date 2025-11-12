import { FaGithub, FaInstagram, FaTiktok, FaEnvelope } from "react-icons/fa";
import * as Avatar from "@radix-ui/react-avatar";
import * as Tooltip from "@radix-ui/react-tooltip";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-700 text-white flex flex-col items-center justify-center p-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 w-full max-w-md text-center space-y-6">

        {/* Avatar */}
        <Avatar.Root className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-slate-600">
          <Avatar.Image
            className="w-full h-full rounded-full object-cover"
            src="https://avatars.githubusercontent.com/u/229056512?s=400&u=600b781c3b502f558665fdd6f0c151b208f6d5c6&v=4"
            alt="Profile picture"/>
        </Avatar.Root>

        {/* Name */}
        <h1 className="text-3xl font-bold">Kobchai Leawjuntron</h1>
        <p className="text-gray-300">Database Developer | Data Engineer</p>

        {/* About */}
        <p className="text-gray-400 leading-relaxed">
          สวัสดีครับ ผมเป็นนักศึกษาที่ชื่นชอบงานด้านฐานข้อมูล ชอบวิเคราะห์และจัดการข้อมูลให้เป็นระบบ
          สนใจการออกแบบฐานข้อมูล การเขียน SQL รวมถึงการนำข้อมูลไปใช้ต่อยอดในงานจริง
          ในอนาคตอยากทำงานในสาย Database Developer หรือ Data Engineer
          เพื่อได้ใช้ความรู้สร้างระบบข้อมูลที่มีคุณภาพและมีประสิทธิภาพต่อองค์กรครับ
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-6">
          <Tooltip.Provider>
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <a
                  href="https://github.com/Kobchai-Tar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl hover:text-sky-400 transition"
                >
                  <FaGithub />
                </a>
              </Tooltip.Trigger>
              <Tooltip.Content className="bg-slate-800 text-white text-sm px-2 py-1 rounded-md">
                GitHub
              </Tooltip.Content>
            </Tooltip.Root>

            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <a
                  href="https://www.instagram.com/sxmx.tkb/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl hover:text-pink-400 transition"
                >
                  <FaInstagram />
                </a>
              </Tooltip.Trigger>
              <Tooltip.Content className="bg-slate-800 text-white text-sm px-2 py-1 rounded-md">
                Instagram
              </Tooltip.Content>
            </Tooltip.Root>

            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <a
                  href="https://www.tiktok.com/@jxstsame"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl hover:text-gray-200 transition">
                  <FaTiktok />
                </a>
              </Tooltip.Trigger>
              <Tooltip.Content className="bg-slate-800 text-white text-sm px-2 py-1 rounded-md">
                TikTok
              </Tooltip.Content>
            </Tooltip.Root>

              <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <a
                href="mailto:hayatekungtar@gmail.com"
                className="text-2xl hover:text-sky-400 transition"
              >
                <FaEnvelope />
              </a>
            </Tooltip.Trigger>
            <Tooltip.Content className="bg-slate-800 text-white text-sm px-2 py-1 rounded-md">
              Email Me
            </Tooltip.Content>
          </Tooltip.Root>
        </Tooltip.Provider>
        </div>
      </div>

      <footer className="mt-10 text-gray-400 text-sm">
        © {new Date().getFullYear()} Kobchai Leawjuntron. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
