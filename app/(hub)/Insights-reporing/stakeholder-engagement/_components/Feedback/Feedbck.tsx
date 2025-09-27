"use client"
import Popup from "@/components/popup/Popup"
import { usePopupStore } from "@/lib/stores/popupStore"
// import InteractionForm from "../Interactions/InteractionForm";
// import { Label } from "@/components/ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


function Feedbck() {

  const { openPopup } = usePopupStore();

  const handleOpen = () => {
    openPopup(
      <Popup id="form-popup" options={{ size: "full", type: "modal", blur: false }}>

        <Popup.Header>Fill the Form</Popup.Header>


        <Popup.Body>

          {/* <InteractionForm /> */}
          {/* <div className="grid grid-cols-10 gap-5 ">
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
            <div>1</div>
          </div> */}
        </Popup.Body>

        <Popup.Footer>

          <Popup.RejectButton>Cancel</Popup.RejectButton>


          <Popup.AcceptButton form="popup-form" className="border text-black border-black">
            Submit
          </Popup.AcceptButton>
        </Popup.Footer>
      </Popup>,
      { id: "form-popup" }
    );
  };

  return <button onClick={handleOpen}>Open Form Popup</button>;
}



export default Feedbck