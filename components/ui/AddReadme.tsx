'use client'

import { useState, useEffect } from "react";
import { marked } from "marked";

export default function CreateReadmePage() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("")
    const [content, setContent] = useState("");
    const [preview, setPreview] = useState("");

     useEffect(() => {
       const md = `# ${title}\n\n${description}\n\n${content}`

       const parseMarkdown = async() => {
        const html = await marked.parse(md)
        setPreview(html)
       }

       parseMarkdown()
    }, [title, description, content]);

    // Download as .md file
    const downloadReadme = () => {
        const blob = new Blob([`# ${title}\n\n${description}\n\n${content}`], { type: "text/markdown" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${title || "readme"}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div>
            <h1 className="text-center text-2xl">Create your readme</h1>
        <div className="flex flex-col md:flex-row min-h-screen p-6 gap-6 bg-gray-700 ">
            <div className="md:w-1/2 flex flex-col gap-4 p-4 bg-gray-800 rounded-lg">
                <div><label>Title</label></div>
                <input type="text"
                placeholder="Project Title"
                className="p-3 rounded-lg bg-slate-800 border-1 text-white"
                value={title}
                onChange={(e) => setTitle(e.target.value)}/>
                <div><label>Short Description</label></div>
                <input type="text"
                placeholder="Project Description"
                className="p-3 rounded-lg bg-slate-800 border-1 text-white"
                value={description}
                onChange={(e) => setDescription(e.target.value)}/>
                <div><label>Content</label></div>
                <textarea name="" id="" 
                placeholder="Write detailed markdown here (installation, usage, features...)"
                className="p-3 rounded-lg text-white flex-1 h-93 border-1"
                onChange={(e) => setContent(e.target.value)}/>
                <div className="flex gap-4">
                    <button
                    onClick={downloadReadme}
                        className="bg-green-500 px-4 py-2 rounded-lg hover:bg-green-600"
                        
                    >
                        Download
                    </button>
                </div>
            </div>
            <div className="md:w-1/2  p-4 rounded-lg bg-gray-900 h-full overflow-hidden">
                <div className="prose prose-invert" dangerouslySetInnerHTML={{ __html: preview }} />
            </div>
        </div>
        </div>
    );
}
