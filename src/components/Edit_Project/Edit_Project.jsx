
function Edit_Project({ project, setProjects, setEdit }) {


    const onChangeDetails = (e) => {
        e.preventDefault()

        const name = e.target.name
        let value = e.target.value

        setProjects((allprojects) => {
            return allprojects.map(project => (
                project.id === project.id ? {
                    ...project, [name]: value
                } : project
            ))
        })

    }

    const UpdateProject = (e) => {
        e.preventDefault()
        setEdit(false)
    }




    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
            <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#121215] border border-zinc-800 rounded-2xl shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between p-5 sm:p-6 border-b border-zinc-800">
                    <div>
                        <h2 className="text-lg font-bold text-white tracking-tight">
                            Edit Project
                        </h2>

                        <p className="text-xs text-zinc-500 mt-1">
                            Update your project information
                        </p>
                    </div>

                    <button
                        onClick={() => setEdit(false)}
                        type="button"
                        className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={UpdateProject} className="p-5 sm:p-6 space-y-5">
                    {/* Project Name */}
                    <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-2">
                            Project Name
                        </label>

                        <input
                            type="text"
                            name="projectName"
                            value={project.projectName}
                            onChange={onChangeDetails}
                            placeholder="Enter project name"
                            className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
                        />
                    </div>

                    {/* Category + Status */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-zinc-400 mb-2">
                                Category
                            </label>

                            <select
                                name="category"
                                value={project.category}
                                onChange={onChangeDetails}
                                className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all">
                                <option>Web Development</option>
                                <option>AI & ML</option>
                                <option>Mobile App</option>
                                <option>Cloud / DevOps</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-zinc-400 mb-2">
                                Status
                            </label>

                            <select
                                name="status"
                                value={project.status}
                                onChange={onChangeDetails}
                                className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all">
                                <option>Pending</option>
                                <option>Completed</option>
                            </select>
                        </div>
                    </div>

                    {/* Client */}
                    <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-2">
                            Client
                        </label>

                        <input
                            type="text"
                            name="client"
                            value={project.client}
                            onChange={onChangeDetails}
                            placeholder="Client name"
                            className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
                        />
                    </div>

                    {/* URL + Domain */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-zinc-400 mb-2">
                                Project URL
                            </label>

                            <input
                                type="url"
                                name="url"
                                value={project.url}
                                onChange={onChangeDetails}
                                placeholder="https://example.com"
                                className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-zinc-400 mb-2">
                                Domain
                            </label>

                            <input
                                type="url"
                                name="domain"
                                value={project.url}
                                onChange={onChangeDetails}
                                placeholder="example.com"
                                className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
                            />
                        </div>
                    </div>

                    {/* Quantity + Unit Budget */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-zinc-400 mb-2">
                                Quantity
                            </label>

                            <input
                                type="number"
                                name="quantity"
                                value={project.quantity}
                                onChange={onChangeDetails}
                                min="1"
                                placeholder="1"
                                className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-zinc-400 mb-2">
                                Unit Budget
                            </label>

                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">
                                    $
                                </span>

                                <input
                                    type="number"
                                    name="unitBudget"
                                    value={project.unitBudget}
                                    onChange={onChangeDetails}
                                    min="0"
                                    placeholder="0"
                                    className="w-full pl-7 pr-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Total Preview */}
                    <div className="flex items-center justify-between rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-3">
                        <div>
                            <p className="text-xs text-zinc-500">Total Budget</p>

                            <p className="text-sm font-bold text-emerald-400 font-mono-code mt-0.5">
                                ${project.unitBudget * project.quantity}
                            </p>
                        </div>

                        <span className="text-[11px] text-zinc-600">
                            Quantity × Unit Budget
                        </span>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
                        <button
                            onClick={() => setEdit(false)}
                            type="button"
                            className="px-4 py-2 rounded-xl border border-zinc-800 text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={UpdateProject}
                            type="submit"
                            className="px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-sm font-semibold text-white transition-colors cursor-pointer"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Edit_Project;
