import LaunchPad from "@/components/LaunchPad/LaunchPad";

export default function page() {

  return (
    <div className='bg-page text-1 text-xl h-full px-10'>

    <div className="mb-6">
      <h2 className="text-xl font-semibold">Browse by Category</h2>
      <p className="text-base mt-1">Choose a category, then a module</p>
    </div>

    <LaunchPad />

    </div>
  );
}
