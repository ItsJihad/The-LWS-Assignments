function MiniCard() {
    return (
        <div className="p-3 bg-[#FFF5E6] rounded-2xl border border-[#111827]/5 flex flex-col justify-between">
            <span className="text-xs text-[#6B7280] font-medium">
                🍱 Food
            </span>

            <span
                className="text-sm font-bold font-mono text-[#111827] mt-1"
                id="cat-food-total"
            >
                $420.00
            </span>
        </div>
    );
}

export default MiniCard;