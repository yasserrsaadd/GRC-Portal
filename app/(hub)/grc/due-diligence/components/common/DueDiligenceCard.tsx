import { DDCardProps } from "@/lib/types/ddiligence.types"
import Link from "next/link"
import { FaCheckCircle } from "react-icons/fa"
import { FaArrowRightLong } from "react-icons/fa6"

function DueDiligenceCard({ link, title, description, items, btnText, icon: Icon }: DDCardProps) {
  return (
    <Link href={link} className="block rounded-3xl w-full border-2 border-subtle hover:border-accent bg-white dark:bg-[#282828] dark:text-white dark:border-gray-700 p-6 shadow-sm transition-all">
      <div className="flex justify-center items-center w-16 h-16 rounded-full bg-[#07838F1A] mb-4">
        <Icon />
      </div>

      <h2 className="text-[32px] max-md:text-start font-semibold text-[#272727] dark:text-white">{title}</h2>
      <p className="text-secondery max-md:text-start text-lg mt-1">{description}</p>

      <div className="flex max-md:flex-col justify-between mt-4 bg-[#07838F1A] p-4 rounded-lg">
        <div>
          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-accent mb-2 last:mb-0"
            >
              <FaCheckCircle className="text-lg" />
              <span className="text-lg max-md:text-start text-muted">{item}</span>
            </div>
          ))}
        </div>
        <h5 className="text-accent self-end font-semibold mt-4 flex gap-2 items-center hover:underline">
          {btnText} <FaArrowRightLong />
        </h5>
      </div>
    </Link>
  )
}

export default DueDiligenceCard