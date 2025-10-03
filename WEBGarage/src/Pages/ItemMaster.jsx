import React, { useEffect, useState } from "react";
import Select from "react-select";
import axios from "axios";
import { useSelector } from "react-redux";
import AllPagesMasterNavbar from "../Components/MasterNavbar/AllPagesMasterNavbar";

const ItemMasterScreen = () => {
  const [productType, setProductType] = useState(null);
  const [itemCode, setItemCode] = useState("");
  const [category, setCategory] = useState(null);
  const [classification, setClassification] = useState(null);
  const [size, setSize] = useState(null);
  const [itemDescription, setItemDescription] = useState("");
  const [selectItemName, setSelectItemName] = useState(null);
  const [itemName, setItemName] = useState("");
  const [subCategory, setSubCategory] = useState(null);
  const [ItemFinishedRM, setItemFinishedRM] = useState(null);
  const [standardCost, setStandardCost] = useState("");
  const [ItemSpecifications, setItemSpecifications] = useState("");
  const BASEURL = import.meta.env.VITE_REACT_APP_BASEURL;
  const BASEURL_Global = import.meta.env.VITE_REACT_APP_BASEURL_GLOBAL;

  const authToken = window.sessionStorage.getItem("auth-token");
  const sessionToken = window.sessionStorage.getItem("session-token");
  const state = useSelector((state) => state.loginreducer);

  const userCode = state?.user?.userCode || "";
  console.log("userCode--->", userCode);
  const dummyOptions = [
    { label: "Option 1", value: "Option 1" },
    { label: "Option 2", value: "Option 2" },
    { label: "Option 3", value: "Option 3" },
  ];

  const finishedRMOptions = [
    { label: "FINISHED PRODUCT", value: "F" },
    { label: "RAW MATERIAL", value: "R" },
  ];

  const [itemCategory, setItemCategory] = useState([]);
  const [itemSubCategory, setItemSubCategory] = useState([]);
  const [itemClassification, setItemClassification] = useState([]);

  useEffect(() => {
    if (sessionToken) {
      fetchAllViewData();
    }
  }, [sessionToken]);

  const fetchAllViewData = async () => {
    try {
      const res625 = await axios.get(
        `${BASEURL_Global}/globalViewHandler?viewname=625`,
        {
          headers: { "session-token": sessionToken },
        }
      );

      console.log("Viewname 625 (VWITEMLIST):", res625.data);
    } catch (e) {
      console.error("Error fetching view 625:", e.message);
    }

    try {
      const res434 = await axios.get(
        `${BASEURL_Global}/globalViewHandler?viewname=434`,
        {
          headers: { "session-token": sessionToken },
        }
      );

      setItemCategory(res434.data);
      setItemSubCategory(res434.data);
    } catch (e) {
      console.error("Error fetching view 434:", e.message);
    }

    try {
      const res435 = await axios.get(
        `${BASEURL_Global}/globalViewHandler?viewname=435`,
        {
          headers: { "session-token": sessionToken },
        }
      );

      setItemClassification(res435.data);
    } catch (e) {
      console.error("Error fetching view 435:", e.message);
    }
  };

  const handleSaveItem = async () => {
    if (
      !itemCode ||
      !itemName ||
      !itemDescription ||
      !category ||
      !subCategory ||
      !classification ||
      !standardCost ||
      !ItemSpecifications ||
      !ItemFinishedRM
    ) {
      return alert("Please fill all item fields");
    }

    if (!window.confirm("Are you sure you want to save this item?")) return;

    const payload = {
      ITEMCODE: itemCode,
      ITEMMAINNAME: itemName,
      ITEMDESCRIPTION: itemDescription,
      ITEMCATEGORY: category.CATEGORY,
      ITEMSUBCATEGORY: subCategory.CATEGORY,
      ITEMCLASSIFICATION: classification.CLASSIFICATION,
      ITEMCOST: Number(standardCost),
      ITEMSPECIFICATIONS: ItemSpecifications,
      ITEMFINISHEDRM: ItemFinishedRM.value,
      CREATEDBY: userCode,
    };

    try {
      const response = await axios.post(
        `${BASEURL_Global}/globalSPHandler?spname=159`,
        payload,
        { headers: { "session-token": sessionToken } }
      );

      const result = response.data;
      if (result?.message) {
        alert(`Success: ${result.message}`);
        window.location.reload();
      } else {
        alert(`Error: ${result?.ERROR_STATUS || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Error saving item:", error);
      alert("Failed to save item.");
    }
  };

  return (
    <div className="bg-blue-50 min-h-screen">
      <AllPagesMasterNavbar />
      <div className="px-8 ">
        <div className="flex justify-between items-baseline gap-4 ">
          <h1 className="text-xl md:text-2xl font-bold text-center mb-8">
            Item Master
          </h1>
          <div className="flex gap-4 mt-4">
            <button
              className="bg-red-600 text-white  px-2 md:px-6 md:py-2 rounded"
              onClick={() => window.location.reload()}
            >
              New
            </button>
            <button
              className="bg-blue-600 text-white px-2 md:px-6 md:py-2  rounded"
              onClick={handleSaveItem}
            >
              Save
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">
              Product Type
            </p>
            <Select
              options={dummyOptions}
              value={productType}
              onChange={setProductType}
              placeholder="Select Product Type"
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">Item Name</p>
            <Select
              options={dummyOptions}
              value={selectItemName}
              onChange={setSelectItemName}
              placeholder="Select Item Name"
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">Item Code</p>
            <input
              type="text"
              className="border p-2 rounded"
              placeholder="Enter Item Code"
              value={itemCode}
              onChange={(e) => setItemCode(e.target.value)}
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">Item Name</p>
            <input
              type="text"
              className="border p-2 rounded"
              placeholder="Enter Item Name"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">Category</p>
            <Select
              options={itemCategory.map((item) => ({
                label: item.CATEGORY,
                value: item,
              }))}
              value={category && { label: category.CATEGORY, value: category }}
              onChange={(opt) => setCategory(opt.value)}
              placeholder="Select Category"
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">
              Sub Category
            </p>
            <Select
              options={itemSubCategory.map((item) => ({
                label: item.CATEGORY,
                value: item,
              }))}
              value={
                subCategory && {
                  label: subCategory.CATEGORY,
                  value: subCategory,
                }
              }
              onChange={(opt) => setSubCategory(opt.value)}
              placeholder="Select Sub Category"
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">
              Classification
            </p>
            <Select
              options={itemClassification.map((item) => ({
                label: item.CLASSIFICATION,
                value: item,
              }))}
              value={
                classification && {
                  label: classification.CLASSIFICATION,
                  value: classification,
                }
              }
              onChange={(opt) => setClassification(opt.value)}
              placeholder="Select Classification"
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">Size</p>
            <Select
              options={dummyOptions}
              value={size}
              onChange={setSize}
              placeholder="Select Size"
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">
              Item Finished RM
            </p>
            <Select
              options={finishedRMOptions}
              value={ItemFinishedRM}
              onChange={setItemFinishedRM}
              placeholder="ITEM FINISHED RM"
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">
              Standard Cost
            </p>
            <input
              type="number"
              className="border p-2 rounded"
              placeholder="Enter Standard Cost"
              value={standardCost}
              onChange={(e) => setStandardCost(e.target.value)}
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">
              Item Specifications
            </p>
            <textarea
              className="border p-2 rounded h-24"
              placeholder="Enter Item Specifications"
              value={ItemSpecifications}
              onChange={(e) => setItemSpecifications(e.target.value)}
            />
          </div>

          <div className="flex flex-col w-full md:w-[32%]">
            <p className="text-sm font-medium text-gray-700 mb-1">
              Item Description
            </p>
            <textarea
              className="border p-2 rounded h-24"
              placeholder="Enter Description"
              value={itemDescription}
              onChange={(e) => setItemDescription(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemMasterScreen;
