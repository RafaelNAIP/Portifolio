'use client'

import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import FileDownloadIcon from "@mui/icons-material/FileDownload";

export function PortifolioHeader () {
    return (
    <header className="h-18 w-full flex items-center px-4 lg:px-10 justify-between border-b border-b-gray-300">
        <h1 className="text-lg lg:text-xl font-bold text-foreground">Rafael Mesquita</h1>
        <div className="flex gap-2 lg:gap-4 items-center">
          <a
            href="https://www.linkedin.com/in/rafael-mesquita-9b8798193/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="cursor-pointer transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
          >
            <LinkedInIcon color="info" fontSize="large" />
          </a>
          <a
            href="https://github.com/RafaelNAIP"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="cursor-pointer transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
          >
            <GitHubIcon fontSize="large" />
          </a>
          <a
            href="/CV_Rafael_Mesquita.pdf"
            download="CV_Rafael_Mesquita.pdf"
            className="bg-[#008a91] p-2 rounded-md text-white text-xs lg:text-sm flex items-center gap-1 lg:gap-2 px-3 lg:px-5 cursor-pointer transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
          >
            <FileDownloadIcon htmlColor="#FFFFFF" fontSize="small" />
            Resume
          </a>
        </div>
    </header>
    )
}
