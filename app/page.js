"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-white px-6">
      {/* HERO SECTION */}
      <div className="max-w-4xl mx-auto text-center py-20">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Christian Okafor
        </motion.h1>

        <motion.p
          className="mt-4 text-lg text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          VoIP & Telecom Engineer — building resilient SIP platforms and
          optimizing call quality with QoS.
        </motion.p>

        <div className="mt-6 flex justify-center gap-4">
          <a
            href="#projects"
            className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-500"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-4 py-2 rounded border border-gray-500"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* SKILLS SECTION */}
      <section className="w-full py-20 bg-gray-800 text-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10 text-center">Skills</h2>

          {[
            { name: "SIP", level: 90 },
            { name: "RTP", level: 85 },
            { name: "Asterisk", level: 80 },
            { name: "Kamailio", level: 75 },
            { name: "QoS", level: 88 },
            { name: "OpenSIP", level: 80 },
            { name: "Linux", level: 92 },
          ].map((skill, index) => (
            <div key={index} className="mb-6">
              <div className="flex justify-between mb-1">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-700 h-4 rounded-lg overflow-hidden">
                <div
                  className="bg-blue-500 h-4 rounded-lg transition-all duration-1000 ease-in-out"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
