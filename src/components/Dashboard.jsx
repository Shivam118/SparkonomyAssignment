import React, { useState } from "react";
import SignalIcon from "./icons/SignalIcon";
import PlusIcon from "./icons/PlusIcon";
import CrownIcon from "./icons/CrownIcon";
import CalendarIcon from "./icons/CalendarIcon";
import DropdownIcon from "./icons/DropdownIcon";
import BellIcon from "./icons/BellIcon";
import EditIcon from "./icons/EditIcon";
import LogoIcon from "./icons/LogoIcon";
import { MdArrowBackIos } from "react-icons/md";

const Dashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("3Months");
  const [showInvoiceList, setShowInvoiceList] = useState(true);
  const [showStatusDropdown, setShowStatusDropdown] = useState(null);
  const [invoiceStatuses, setInvoiceStatuses] = useState([
    {
      id: 1,
      client: "Client Name",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Update Status",
      color: "#8A2BE2",
    },
    {
      id: 2,
      client: "Client Name",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Unpaid",
      color: "#999999",
    },
    {
      id: 3,
      client: "Income Trend",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Disputed",
      color: "#ff2d55",
    },
    {
      id: 4,
      client: "Income Trend",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Paid",
      color: "#34c759",
    },
    {
      id: 5,
      client: "Income Trend",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Paid",
      color: "#34c759",
    },
    {
      id: 6,
      client: "Income Trend",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Partially Paid",
      color: "#ffcc00",
    },
    {
      id: 7,
      client: "Income Trend",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Paid",
      color: "#34c759",
    },
    {
      id: 8,
      client: "Income Trend",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Overdue",
      color: "#ff2d55",
      hasNotification: true,
    },
    {
      id: 9,
      client: "Income Trend",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Awaited",
      color: "#ffcc00",
      hasNotification: true,
    },
    {
      id: 10,
      client: "Income Trend",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Draft",
      color: "#999999",
      hasEdit: true,
    },
    {
      id: 11,
      client: "Income Trend",
      amount: "₹1,25,000",
      dueDate: "2024-06-15",
      status: "Paid",
      color: "#34c759",
    },
  ]);

  // Function to format date as dd:mm:yyyy
  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}:${month}:${year}`;
  };

  // Function to calculate date range based on selected period
  const getDateRange = (period) => {
    const today = new Date();
    const startDate = new Date();

    switch (period) {
      case "1Month":
        startDate.setMonth(today.getMonth() - 1);
        break;
      case "3Months":
        startDate.setMonth(today.getMonth() - 3);
        break;
      case "1Year":
        startDate.setFullYear(today.getFullYear() - 1);
        break;
      default:
        startDate.setMonth(today.getMonth() - 3);
    }

    return {
      start: formatDate(startDate),
      end: formatDate(today),
    };
  };

  const dateRange = getDateRange(selectedPeriod);

  // Status options for dropdown
  const statusOptions = [
    { label: "Paid", color: "#34c759" },
    { label: "Unpaid", color: "#999999" },
    { label: "Partially Paid", color: "#ffcc00" },
    { label: "Overdue", color: "#ff2d55" },
    { label: "Disputed", color: "#ff2d55" },
    { label: "Awaited", color: "#ffcc00" },
    { label: "Draft", color: "#999999" },
  ];

  // Function to update invoice status
  const updateInvoiceStatus = (invoiceId, newStatus, newColor) => {
    setInvoiceStatuses((prevInvoices) =>
      prevInvoices.map((invoice) =>
        invoice.id === invoiceId
          ? { ...invoice, status: newStatus, color: newColor }
          : invoice
      )
    );
    setShowStatusDropdown(null);
  };

  return (
    <div className="w-full max-w-sm mx-auto bg-white min-h-screen">
      {/* Header Section */}
      <div className="pt-2 text-white relative bg-[#e7cde6]">
        <div className="pl-8 flex justify-between items-center">
          <span className="text-black text-[17px] font-semibold">9:41</span>
          <div className="flex items-center">
            <SignalIcon width={139} height={54} color="#000" />
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center px-4 pt-2 pb-14">
          <div className="flex items-center cursor-pointer">
            <span className="text-xl text-black text-bold">
              <MdArrowBackIos />
            </span>
            <span className="text-[17px] text-black">Back</span>
          </div>
          <span className="text-[17px] font-semibold text-black">Dashboard</span>
          <img
            src="/images/user-avatar.png"
            alt="User Avatar"
            className="w-10 h-10 rounded-full"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-t-[50px] -mt-8 relative z-10 px-3 pt-3 pb-8">
        {/* Create Invoice Section */}
        <div className="bg-gray-100 rounded-[32px] p-6 mb-6 flex flex-col items-center text-center">
          <div className="mb-4">
            <PlusIcon width={51} height={51} />
          </div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              background:
                "linear-gradient(169.7deg, rgba(221,42,123,1) 1.47%, rgba(151,71,255,1) 41.96%, rgba(51,76,202,1) 99.66%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Create New Invoice
          </h2>
          <p className="text-gray-500 text-xs mb-4">
            Start by creating and sending new invoice
          </p>
        </div>

        <p className="text-purple-600 text-xs mb-6 text-center">
          Or Upload an existing invoice and set payment reminder
        </p>

        {/* Time Period Section */}
        <div className="mb-4 p-4 border-2 border-gray-200 rounded-3xl ">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600 font-medium text-sm">Time Period</span>
            <div className="flex items-center gap-1 text-gray-500 text-xs">
              <span>{dateRange.start}</span>
              <span>-</span>
              <span>{dateRange.end}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              className={`px-4 py-1 border-2 border-gray-200 rounded-3xl ${
                selectedPeriod === "1Month" ? "bg-purple-100" : ""
              }`}
              onClick={() => setSelectedPeriod("1Month")}
            >
              <span
                className={`text-sm ${
                  selectedPeriod === "1Month"
                    ? "text-purple-600 font-medium"
                    : "text-gray-500"
                }`}
              >
                1Month
              </span>
            </button>
            <button
              className={`px-4 py-1 border-2 border-gray-200 rounded-3xl ${
                selectedPeriod === "3Months" ? "bg-purple-100" : ""
              }`}
              onClick={() => setSelectedPeriod("3Months")}
            >
              <span
                className={`text-sm ${
                  selectedPeriod === "3Months"
                    ? "text-purple-600 font-medium"
                    : ""
                }`}
              >
                3Months
              </span>
            </button>
            <button
              className={`px-4 py-1 border-2 border-gray-200 rounded-3xl flex items-center gap-1 ${
                selectedPeriod === "1Year" ? "bg-purple-100" : ""
              }`}
              onClick={() => setSelectedPeriod("1Year")}
            >
              <span
                className={`text-sm ${
                  selectedPeriod === "1Year"
                    ? "text-purple-600 font-medium"
                    : "text-gray-500"
                }`}
              >
                1Year
              </span>
              <CrownIcon width={20} height={18} />
            </button>
            <button
              className="px-4 py-1 border-2 border-gray-200 rounded-3xl flex items-center gap-2"
              onClick={() => setSelectedPeriod("Custom")}
            >
              <CalendarIcon width={14} height={16} color="#999999" />
              <span className="text-gray-500 text-sm">Custom</span>
            </button>
          </div>
        </div>

        {/* Total Earnings */}
        <div className="mb-4 p-4 border-2 border-gray-200 rounded-3xl">
          <span className="text-gray-600 font-medium text-sm block mb-2">
            Total Earnings
          </span>
          <span className="text-purple-600 text-xl font-semibold">
            $1,25,000
          </span>
        </div>

        {/* Payment Status Cards */}
        <div className="grid grid-cols-2 gap-3 mb-4 ">
          <div className="p-4 border-2 border-gray-200 rounded-3xl">
            <span className="text-gray-600 font-medium text-sm block mb-2">
              Payment Awaited
            </span>
            <span className="text-purple-600 text-base font-semibold">
              $25,000
            </span>
          </div>
          <div className="p-4 border-2 border-gray-200 rounded-3xl">
            <span className="text-gray-600 font-medium text-sm block mb-2">
              Payment Overdue
            </span>
            <span className="text-purple-600 text-base font-semibold">
              $25,000
            </span>
          </div>
        </div>

        {/* Income Trend */}
        <div className="mb-4 p-4 border-2 border-gray-200 rounded-3xl">
          <h3 className="text-gray-600 font-medium mb-1 text-sm">Income Trend</h3>
          <p className="text-gray-600 text-sm mb-4 leading-relaxed">
            Your monthly income and growth for the last 6 months.
          </p>
          <img
            src="/images/income-chart.png"
            alt="Income Chart"
            className="w-full h-auto"
          />
        </div>

        {/* Your Invoices */}
        <div className="mb-20 mt-6">
          <div
            className="px-2 flex justify-between items-center mb-4 cursor-pointer"
            onClick={() => setShowInvoiceList(!showInvoiceList)}
          >
            <h3 className="text-gray-500 font-semibold text-base">Your Invoices</h3>
            <div
              className={`transition-transform ${
                showInvoiceList ? "rotate-180" : ""
              }`}
            >
              <DropdownIcon width={14} height={8} color="#1f1f1f" />
            </div>
          </div>

          {/* Invoice List */}
          {showInvoiceList && (
            <div className="space-y-3">
              {invoiceStatuses.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex justify-between items-center p-4 border-2 border-gray-200 rounded-xl relative"
                >
                  <div>
                    <div className="text-gray-600 font-medium text-sm">
                      {invoice.client}
                    </div>
                    <div className="text-gray-500 text-xs">
                      {invoice.amount}, Due: {invoice.dueDate}
                    </div>
                  </div>

                  {invoice.status === "Update Status" ? (
                    <div className="relative">
                      <button
                        className="bg-purple-600 text-white px-4 py-2 rounded-3xl flex items-center gap-2"
                        onClick={() =>
                          setShowStatusDropdown(
                            showStatusDropdown === invoice.id
                              ? null
                              : invoice.id
                          )
                        }
                      >
                        <span className="text-xs font-medium">
                          {invoice.status}
                        </span>
                        <DropdownIcon width={9} height={4} color="#ffffff" />
                      </button>

                      {showStatusDropdown === invoice.id && (
                        <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                          {statusOptions.map((option) => (
                            <div
                              key={option.label}
                              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                              onClick={() =>
                                updateInvoiceStatus(
                                  invoice.id,
                                  option.label,
                                  option.color
                                )
                              }
                            >
                              <span style={{ color: option.color }} className="text-xs">
                                {option.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span
                        className="text-xs font-medium px-4 py-2 rounded-3xl"
                        style={{
                          color: invoice.color, 
                          backgroundColor: `${invoice.color}20`,
                        }}
                      >
                        {invoice.status}
                      </span>

                      {invoice.hasNotification && (
                        <BellIcon width={15} height={19} color="#999999" />
                      )}
                      {invoice.hasEdit && (
                        <EditIcon width={14} height={14} color="#999999" />
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 pt-6 flex flex-col items-center gap-1">
          <LogoIcon width={94} height={24} />
          <span className="text-gray-400 text-[10px]">
            sparking the creator economy
          </span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
