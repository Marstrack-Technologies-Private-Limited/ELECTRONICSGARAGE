import React, { useEffect, useState } from "react";
import Select from "react-select";
import axios from "axios";
import { useSelector } from "react-redux";
import AllPagesMasterNavbar from "../Components/MasterNavbar/AllPagesMasterNavbar";
import Loading from "../Components/Loading/Loading";
const SerialMaster = () => {
  const [itemCode, setItemCode] = useState("");
  const [category, setCategory] = useState(null);
  const [selectitemSerialName, setSelectitemSerialName] = useState(null);
  const [QuantityOfSerials, setQuantityOfSerials] = useState("");
  const [BagWeight, setBagWeight] = useState("");
  const [itemCategory, setItemCategory] = useState([]);
  const [itemNameOptions, setItemNameOptions] = useState([]);
  const [lastSerialCount, setLastSerialCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const BASEURL = import.meta.env.VITE_REACT_APP_BASEURL;
  const BASEURL_Global = import.meta.env.VITE_REACT_APP_BASEURL_GLOBAL;
  const authToken = window.sessionStorage.getItem("auth-token");
  const sessionToken = window.sessionStorage.getItem("session-token");
  const state = useSelector((state) => state.loginreducer);
  const userCode = state?.user?.userCode || "";

  useEffect(() => {
    if (sessionToken) fetchAllViewData();
  }, [sessionToken]);

  const fetchAllViewData = async () => {
    setIsLoading(true);
    try {
      const res434 = await axios.get(
        `${BASEURL_Global}/globalViewHandler?viewname=655&CLIENTEMAIL=test78@gmail.com`,
        { headers: { "session-token": sessionToken } }
      );
      setItemCategory(res434.data);
      setIsLoading(false);
    } catch (e) {
      setIsLoading(false);

      console.error("Error fetching view 434:", e.message);
    }
    try {
      const res434 = await axios.get(
        `${BASEURL_Global}/globalViewHandler?viewname=654&ENQUIRYNO=21`,
        { headers: { "session-token": sessionToken } }
      );
      setItemCategory(res434.data);
      setIsLoading(false);
    } catch (e) {
      setIsLoading(false);

      console.error("Error fetching view 434:", e.message);
    }
  };

  const handleSaveItem = async () => {
    if (!selectitemSerialName?.value || !category || !QuantityOfSerials) {
      return alert("Please fill all required fields");
    }

    const qty = parseInt(QuantityOfSerials, 10);
    if (isNaN(qty) || qty <= 0) {
      return alert("Quantity must be a valid positive number");
    }
    if (isNaN(BagWeight) || BagWeight <= 0) {
      return alert("Bag Weight must be a valid positive number");
    }

    if (!window.confirm(`Are you sure you want to save ${qty} items?`)) return;
    setIsLoading(true);

    let successCount = 0;
    let errorCount = 0;
    const errors = [];

    for (let i = 0; i < qty; i++) {
      const nextSerial = lastSerialCount + 1 + i;
      const itemSerialName = `${selectitemSerialName?.value}-${nextSerial}-${BagWeight}-${category}`;

      const payload = {
        ITEMCODE: selectitemSerialName?.value,
        ITEMSERIAL: itemSerialName,
        CREATEDBY: userCode,
      };

      try {
        const response = await axios.post(
          `${BASEURL_Global}/globalSPHandler?spname=894`,
          payload,
          { headers: { "session-token": sessionToken } }
        );

        const result = response.data;
        if (result?.message) {
          successCount++;
        } else {
          errorCount++;
          errors.push(
            result?.ERROR_STATUS || `Unknown error for ${itemSerialName}`
          );
        }
      } catch (error) {
        setIsLoading(false);

        errorCount++;
        errors.push(error.message || `Request failed for ${itemSerialName}`);
      }
    }

    alert(
      `Saved ${successCount} serials successfully${
        errorCount > 0 ? `. ${errorCount} errors occurred.` : ""
      }`
    );

    if (errorCount > 0) {
      console.error("Errors:", errors);
    }

    window.location.reload();
  };
  const handleSaveItemImage = async () => {
    setIsLoading(true);

    const payload = {
      ITEMCODE: "TOMKE001-1",
      IMAGEPATH:
        "https://marstrackstorage.s3.amazonaws.com/732627a0-302c-11f0-a876-1dc2b8f1eace",
      SUCCESS_STATUS: "",
      ERROR_STATUS: "",
    };

    try {
      const response = await axios.post(
        `${BASEURL_Global}/globalSPHandler?spname=912`,
        payload,
        { headers: { "session-token": sessionToken } }
      );

      const result = response.data;
      console.log("result -->", result);
    } catch (error) {
      setIsLoading(false);

      console.log("error-->", error);
    }

    // window.location.reload();
  };
  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="bg-blue-50 min-h-screen">
      <AllPagesMasterNavbar />
      <div className="px-8">
        <div className="flex justify-between items-baseline gap-4">
          <h1 className="text-xl md:text-2xl font-bold text-center mb-8">
            Serial Master
          </h1>
          <div className="flex gap-4 mt-4">
            <button
              className="bg-red-600 text-white px-4 py-2 rounded"
              onClick={() => window.location.reload()}
              disabled={isLoading}
            >
              New
            </button>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2"
              onClick={handleSaveItemImage}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                  Saving...
                </>
              ) : (
                "Save"
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">Category</p>
            <Select
              options={itemCategory.map((item) => ({
                label: item.CATEGORY,
                value: item.CATEGORY,
              }))}
              value={category ? { label: category, value: category } : null}
              onChange={(opt) => setCategory(opt.value)}
              placeholder="Select Category"
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">Item Name</p>
            <Select
              options={itemNameOptions}
              value={selectitemSerialName}
              onChange={setSelectitemSerialName}
              placeholder="Select Item Name"
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">Item Code</p>
            <input
              type="text"
              className="border p-2 rounded"
              placeholder="Enter Item Code"
              readOnly
              value={selectitemSerialName?.value}
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">
              Quantity of Serials
            </p>
            <input
              type="number"
              className="border p-2 rounded"
              placeholder="Enter Quantity"
              value={QuantityOfSerials}
              onChange={(e) => setQuantityOfSerials(e.target.value)}
            />
          </div>
          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">
              Bag Weight{" "}
            </p>
            <input
              type="number"
              className="border p-2 rounded"
              placeholder="Enter Bag Weight"
              value={BagWeight}
              onChange={(e) => setBagWeight(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SerialMaster;
