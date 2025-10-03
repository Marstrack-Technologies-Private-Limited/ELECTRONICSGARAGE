import { useState } from "react";
import axios from "axios";
import AllPagesMasterNavbar from "../Components/MasterNavbar/AllPagesMasterNavbar";

export default function JobCardForm() {
  const [formData, setFormData] = useState({
    clientName: "",
    tel: "",
    modelNo: "",
    dateReceived: "",
    diagnosis: "",
    diagnosisFee: "",
    charger: "",
    ram: "",
    screen: "",
    hardDisk: "",
    dvrRw: "",
    wifi: "",
    support: "",
    technicianName: "",
    clientSignature: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/jobcard", formData);
      alert("Form submitted successfully: " + res.data.message);
    } catch (error) {
      console.error(error);
      alert("Error submitting form");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <AllPagesMasterNavbar />{" "}
      <section className="md:flex justify-center items-start p-6 bg-gray-100">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-md rounded-lg p-6 w-full max-w-[90%]"
        >
          {/* Row 1 */}
          <div className="md:flex mb-2">
            <label className="w-40 text-right ml-2">Client Name:</label>
            <input
              name="clientName"
              value={formData.clientName}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-64"
            />
            <label className="w-40 text-right ml-2 ml-4">Date Received:</label>
            <input
              name="dateReceived"
              type="date"
              value={formData.dateReceived}
              onChange={handleChange}
              className="border px-2 py-1 text-sm "
            />
            <label className="w-40 text-right ml-2 font-bold text-red-600">
              Job Card No.:
            </label>
            <input
              name="clientName"
              value={formData.clientName}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-24"
            />
          </div>
          {/* Row 2 */}
          <div className="md:flex mb-2">
            <label className="w-40 text-right ml-2">Tel:</label>
            <input
              name="tel"
              value={formData.tel}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-64"
            />
            <label className="w-40 text-right ml-2 ml-4">Diagnosis:</label>
            <input
              name="diagnosis"
              value={formData.diagnosis}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-64"
            />
          </div>
          {/* Row 3 */}
          <div className="md:flex mb-2">
            <label className="w-40 text-right ml-2">Model No:</label>
            <input
              name="modelNo"
              value={formData.modelNo}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-64"
            />
          </div>
          {/* Row 4 */}
          <div className="md:flex mb-2">
            <label className="w-40 text-right ml-2">Diagnosis Fee:</label>
            <input
              name="diagnosisFee"
              value={formData.diagnosisFee}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-40"
            />
            <label className="w-40 text-right ml-2 ml-4">Charger:</label>
            <input
              name="charger"
              value={formData.charger}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-40"
            />
          </div>
          {/* Row 5 */}
          <div className="md:flex mb-2">
            <label className="w-40 text-right ml-2">RAM:</label>
            <input
              name="ram"
              value={formData.ram}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-40"
            />
            <label className="w-40 text-right ml-2 ml-4">Screen:</label>
            <input
              name="screen"
              value={formData.screen}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-40"
            />
            <label className="w-40 text-right ml-2 ml-4">Hard Disk:</label>
            <input
              name="hardDisk"
              value={formData.hardDisk}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-40"
            />
          </div>
          {/* Row 6 */}
          <div className="md:flex mb-2">
            <label className="w-40 text-right ml-2">DVR RW:</label>
            <input
              name="dvrRw"
              value={formData.dvrRw}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-40"
            />
            <label className="w-40 text-right ml-2 ml-4">WiFi:</label>
            <input
              name="wifi"
              value={formData.wifi}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-40"
            />
            <label className="w-40 text-right ml-2 ml-4">Support:</label>
            <input
              name="support"
              value={formData.support}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-40"
            />
          </div>
          {/* Row 7 */}
          <div className="md:flex mb-2">
            <label className="w-40 text-right ml-2">Technician Name:</label>
            <input
              name="technicianName"
              value={formData.technicianName}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-64"
            />
          </div>
          {/* Row 8 */}
          <div className="md:flex mb-4">
            <label className="w-40 text-right ml-2">Client Signature:</label>
            <input
              name="clientSignature"
              value={formData.clientSignature}
              onChange={handleChange}
              className="border px-2 py-1 text-sm w-64"
            />
          </div>
          {/* Submit */}
          <button
            type="submit"
            className="bg-green-600 text-white ml-40 px-4 py-2 rounded hover:bg-green-700"
          >
            Submit
          </button>
          <p className="text-xs mt-3 border-t pt-2 text-gray-700">
            <strong>
              Machines left for diagnosis MUST not have RAM or Hard Disk.
            </strong>{" "}
            Items not collected after ONE month will attract storage charges.
            Client <strong>MUST</strong> present this Job Card in exchange of
            the machine. Screens and Keyboards <strong>MUST</strong> be
            collected on same day. Diagnosis fees must be paid before machine is
            checked.
          </p>{" "}
        </form>
        {/* Footer Notice */}
      </section>
    </div>
  );
}
