

export default function GRCCommandCenter() {
  return (
    <>
      {/* <CompletedAudits />
      <Utilization />
      <AIvsDataDashboards /> */}
       {/* <iframe title="GRC" width="1920" height="1080" src="https://app.powerbi.com/reportEmbed?reportId=101d7628-0bb3-4f20-8520-6cb9acf40642&autoAuth=true&ctid=4186c49a-aa0e-4556-b34a-94af1bb566a5" frameborder="0" allowFullScreen="true"></iframe> */}
       <div className="w-full h-screen">
  <iframe
    title="GRC"
    src="https://app.powerbi.com/reportEmbed?reportId=101d7628-0bb3-4f20-8520-6cb9acf40642&autoAuth=true&ctid=4186c49a-aa0e-4556-b34a-94af1bb566a5"
    frameBorder={0}
    allowFullScreen
    className="w-full h-full"
  ></iframe>
</div>


    </>
  )
}

