import Header from "./_components/Header";
import DataCollection from "./_components/DataCollection";


export default function NewReporting() {

  return (
    <div className="space-y-4">
      <Header />
      <DataCollection percentComplete={80} />
    </div>
  )
}
