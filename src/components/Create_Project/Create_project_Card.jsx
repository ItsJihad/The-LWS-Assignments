import { useState } from "react";

function Create_project_Card({ setProjects }) {
    const [emptyProject, setEmptyProject] = useState({
        id: crypto.randomUUID(),
        category: "",
        status: "Pending",
        favorite: false,
        projectName: "",
        client: "",
        url: "",
        domain: "",
        quantity: 1,
        unitBudget: "",
    });

    const handleChange = (e) => {
        e.preventDefault();
        const name = e.target.name;
        let value = e.target.value;

        setEmptyProject({
            ...emptyProject,
            [name]: value,
        });
    };

    const [Error, setErrors] = useState({});

    // ------------------------This Validation is GPT Generated----------------------------------
    const validation = (e) => {
        e.preventDefault();

        const newErrors = {};

        // =========================
        // Project Name
        // =========================
        const projectName = emptyProject.projectName.trim();

        if (!projectName) {
            newErrors.projectName = "Project name is required";
        } else if (!/^[a-zA-Z0-9 &-]+$/.test(projectName)) {
            newErrors.projectName =
                "Project name can only contain letters, numbers, spaces, - and &";
        } else if (projectName.length < 3) {
            newErrors.projectName = "Project name must be at least 3 characters";
        }

        // =========================
        // Client
        // =========================
        const client = emptyProject.client.trim();

        if (!client) {
            newErrors.client = "Client name is required";
        } else if (!/^[a-zA-Z0-9 .,&'-]+$/.test(client)) {
            newErrors.client = "Client name contains invalid characters";
        } else if (client.length < 2) {
            newErrors.client = "Client name must be at least 2 characters";
        }

        // =========================
        // URL
        // =========================
        const url = emptyProject.url.trim();

        if (!url) {
            newErrors.url = "URL is required";
        } else {
            try {
                const parsedURL = new URL(url);

                if (!["http:", "https:"].includes(parsedURL.protocol)) {
                    newErrors.url = "URL must start with http:// or https://";
                }
            } catch {
                newErrors.url = "Please enter a valid URL";
            }
        }

        // =========================
        // Category
        // =========================
        const validCategories = [
            "Web Development",
            "Mobile App",
            "UI/UX Design",
            "Cloud / DevOps",
            "AI & Machine Learning",
            "Branding & Growth",
        ];

        if (!emptyProject.category) {
            newErrors.category = "Please select a category";
        } else if (!validCategories.includes(emptyProject.category)) {
            newErrors.category = "Please select a valid category";
        }

        // =========================
        // Budget
        // =========================
        const budget = emptyProject.unitBudget.trim();

        if (!budget) {
            newErrors.unitBudget = "Budget is required";
        } else if (!/^\d+$/.test(budget)) {
            newErrors.unitBudget = "Budget must contain numbers only";
        } else if (Number(budget) <= 0) {
            newErrors.unitBudget = "Budget must be greater than 0";
        }

        // =========================
        // Set Errors
        // =========================
        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    //--------------------------------------------------------------------//

    const handleSubmit = (e) => {
        e.preventDefault();
        validation(e) &&
            setProjects((prev) => [
                ...prev,
                {
                    ...emptyProject,
                    id: crypto.randomUUID(),
                    domain: emptyProject.url
                },
            ]);
    };

    return (
        <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-xl">
            {/* Form Header */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80 mb-5">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500" />

                        <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-tight">
                            Create Project
                        </h3>
                    </div>

                    <p className="text-xs text-zinc-400 mt-0.5">
                        Enter details to add a new project
                    </p>
                </div>

                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 border border-zinc-700">
                    New Entry
                </span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                {/* Project Name */}
                <div>
                    <label
                        htmlFor="projectName"
                        className="block text-xs font-medium text-zinc-300 mb-1"
                    >
                        Project Name <span className="text-rose-400">*</span>
                    </label>

                    <input
                        type="text"
                        name="projectName"
                        value={emptyProject.projectName}
                        onChange={handleChange}
                        placeholder="e.g. NextGen SaaS Dashboard"
                        className={`flex items-center gap-2 w-full px-3 py-2.5
                bg-zinc-950 border rounded-xl
                focus-within:border-zinc-500
                focus-within:ring-1 focus-within:ring-zinc-400/20
                ${Error.projectName ? "border-red-500" : "border-zinc-800"}`}
                    />
                    {Error.projectName && (
                        <p className="text-red-400 text-xs">{Error.projectName}</p>
                    )}
                </div>

                {/* Client Name */}
                <div>
                    <label
                        htmlFor="clientName"
                        className="block text-xs font-medium text-zinc-300 mb-1"
                    >
                        Client Name <span className="text-rose-400">*</span>
                    </label>

                    <input
                        type="text"
                        name="client"
                        value={emptyProject.client}
                        onChange={handleChange}
                        placeholder="e.g. Acme Global Tech"
                        className={`flex items-center gap-2 w-full px-3 py-2.5
                bg-zinc-950 border rounded-xl
                focus-within:border-zinc-500
                focus-within:ring-1 focus-within:ring-zinc-400/20
                ${Error.client ? "border-red-500" : "border-zinc-800"}`}
                    />
                    {Error.projectName && (
                        <p className="text-red-400 text-xs">{Error.client}</p>
                    )}
                </div>

                {/* Project URL */}
                <div>
                    <label
                        htmlFor="projectUrl"
                        className="block text-xs font-medium text-zinc-300 mb-1"
                    >
                        Project URL <span className="text-rose-400">*</span>
                    </label>

                    <input
                        type="url"
                        name="url"
                        value={emptyProject.url}
                        onChange={handleChange}
                        placeholder="https://client-project.com"
                        className={`flex items-center gap-2 w-full px-3 py-2.5
                bg-zinc-950 border rounded-xl
                focus-within:border-zinc-500
                focus-within:ring-1 focus-within:ring-zinc-400/20
                ${Error.url ? "border-red-500" : "border-zinc-800"}`}
                    />
                    {Error.projectName && (
                        <p className="text-red-400 text-xs">{Error.url}</p>
                    )}
                </div>

                {/* Category */}
                <div>
                    <label
                        htmlFor="category"
                        className="block text-xs font-medium text-zinc-300 mb-1"
                    >
                        Category <span className="text-rose-400">*</span>
                    </label>

                    <div className="relative">
                        <select
                            name="category"
                            required
                            value={emptyProject.category}
                            onChange={handleChange}
                            className="w-full px-3 py-2 sm:py-2.5 text-xs bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400/20 transition-all appearance-none cursor-pointer"
                        >
                            <option value="" disabled>
                                Select category...
                            </option>
                            <option>Web Development</option>
                            <option>Mobile App</option>
                            <option>UI/UX Design</option>
                            <option>Cloud / DevOps</option>
                            <option>AI & Machine Learning</option>
                            <option>Branding & Growth</option>
                        </select>

                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-zinc-400">
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Budget */}
                <div>
                    <label
                        htmlFor="budget"
                        className="block text-xs font-medium text-zinc-300 mb-1"
                    >
                        Unit Budget ($ USD) <span className="text-rose-400">*</span>
                    </label>

                    <div
                        className={`flex items-center gap-2 w-full px-3 py-2.5
                bg-zinc-950 border rounded-xl
                focus-within:border-zinc-500
                focus-within:ring-1 focus-within:ring-zinc-400/20
                ${Error.unitBudget ? "border-red-500" : "border-zinc-800"}`}
                    >
                        <span className="text-zinc-500 font-mono-code text-xs">$</span>

                        <input
                            type="number"
                            id="budget"
                            name="unitBudget"
                            placeholder="5000"
                            value={emptyProject.unitBudget}
                            onChange={handleChange}
                            className="flex-1 min-w-0 bg-transparent text-xs
            text-zinc-100 placeholder-zinc-500
            outline-none font-mono-code"
                        />
                    </div>

                    {Error.unitBudget && (
                        <p className="mt-1 text-red-400 text-xs">{Error.unitBudget}</p>
                    )}
                </div>

                {/* Buttons */}
                <div className="pt-3 flex items-center gap-2.5">
                    <button
                        type="submit"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 sm:py-2.5 text-xs font-semibold rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 shadow-sm active:scale-98 transition-all cursor-pointer"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2.5"
                                d="M12 4v16m8-8H4"
                            />
                        </svg>

                        <span>Add Project</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setEmptyProject({
                                category: "",
                                projectName: "",
                                client: "",
                                url: "",
                                domain: "",
                                unitBudget: "",
                            });
                        }}
                        className="px-3.5 py-2 sm:py-2.5 text-xs font-medium rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-all cursor-pointer"
                    >
                        Clear
                    </button>
                </div>

                {/* Cancel Edit Mode */}
                <button
                    type="button"
                    className="hidden w-full text-center text-xs text-zinc-400 hover:text-zinc-200 py-1 transition-colors"
                >
                    Cancel Edit Mode
                </button>
            </form>
        </div>
    );
}

export default Create_project_Card;
