export function subTabClass(active: boolean) {
  return active
    ? 'border border-[rgba(0,0,0,0.09)] bg-[#0a0c11] text-white shadow-[0px_1px_1px_0px_rgba(0,0,0,0.03)]'
    : 'border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] text-[#0a0c11] shadow-[0px_2px_1.5px_0px_rgba(0,0,0,0.03)]'
}
