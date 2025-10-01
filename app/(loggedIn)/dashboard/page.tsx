'use client'


import History from "@/components/Histroy"
import CreateReadmePage from "@/components/ui/AddReadme"
import { UserButton } from "@clerk/nextjs"
import { useState } from "react"


export default function DashboardPage() {
    const [page, selectedPage] = useState("create-readme")
    return (
        <div className="bg-gray-700 min-h-screen text-white">
            <div className="grid grid-cols-7">
                <div className="cols-span-1 mt-2 ml-6 border-r-1">
                    <div className="text-3xl font-bold">
                        Logo
                    </div>
                    <div className="mt-4">
                        <div id="create-readme" className="mb-2">
                            <button className={`p-3 rounded-xl cursor-pointer ${page === "create-readme" ? "bg-gray-300 text-black" : ""}`}
                                onClick={() => selectedPage("create-readme")}
                                >Create Readme
                            </button>
                        </div>
                        <div id="history">
                            <button className={`p-3 rounded-xl cursor-pointer ${page === "history" ? `bg-gray-300 text-black` : ''} `}
                                onClick={() => selectedPage("history")}>
                                History
                            </button>
                        </div>
                    </div>
                    <div className="mt-120">
                        <UserButton />
                    </div>
                </div>
                <div className="col-span-6 mt-5">
                    {page === "create-readme" && <CreateReadmePage />}
                    {page === "history" && <History />}
                </div>
            </div>
        </div>
    )
}