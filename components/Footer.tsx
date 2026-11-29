import Link from "next/link"
import React from "react"

function Footer() {
  return (
    <footer className="-ml-7 lg:-ml-24 w-screen px-7 lg:px-24 border-t border-dashed border-primary bg-primary text-primary-content">
      <div className="mx-auto w-full max-w-(--breakpoint-xl) p-4 py-6 lg:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm sm:text-center">
            © {new Date().getFullYear()}{" "}
            <Link
              href="https://drog.group"
              className="hover:underline text-primary-content"
              target="_blank"
            >
              DROG Group
            </Link>
            . All Rights Reserved.
          </span>
          <Link
            href="https://drog.group"
            className="text-sm hover:underline text-primary-content"
            target="_blank"
          >
            drog.group
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
