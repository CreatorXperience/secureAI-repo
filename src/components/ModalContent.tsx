// SidebarMenu.tsx

const ModalContent = () => {
  return (
    <div className="w-64 h-full bg-white shadow-md rounded-2xl p-6 space-y-6">
      {/* Menu Items */}
      <div className="space-y-4">
        <div className="cursor-pointer">
          <h3 className="text-gray-900 font-medium">Help Center</h3>
          <p className="text-gray-500 text-sm">Support and FAQ</p>
        </div>

        <div className="cursor-pointer bg-indigo-50 rounded-xl p-2">
          <h3 className="text-gray-900 font-medium">Product</h3>
          <p className="text-gray-500 text-sm">Learn what we can do</p>
        </div>

        <div className="cursor-pointer">
          <h3 className="text-gray-900 font-medium">Enterprise</h3>
          <p className="text-gray-500 text-sm">Dedicated support</p>
        </div>

        <div className="cursor-pointer">
          <h3 className="text-gray-900 font-medium">About</h3>
          <p className="text-gray-500 text-sm">Meet the team and our values</p>
        </div>
      </div>
    </div>
  );
};

export default ModalContent;
