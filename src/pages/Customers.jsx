import { memo, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import PageHeader from "../components/PageHeader";
import DataTable from "../components/DataTable";
import { useStore } from "../context/StoreContext";


const blank = {
  name: "",
  email: "",
  phone: ""
};

const Customers = memo(function Customers() {

  // Get customer data and API functions from StoreContext
  const { customers, request, loading } = useStore();

  // Form state
  const [form, setForm] = useState(blank);

  // Stores the ID of the customer being edited
  const [editing, setEditing] = useState(null);

  // Controls whether the form is visible
  const [open, setOpen] = useState(false);

  // Displays success or error messages
  const [message, setMessage] = useState("");


  // CREATE and UPDATE customer
  const save = async (event) => {
    event.preventDefault();

    try {
      await request(
        "customers",
        editing ? "PUT" : "POST",
        form,
        editing
      );

      setOpen(false);
      setEditing(null);
      setForm(blank);
      setMessage("Customer saved.");

    } catch (error) {
      setMessage(error.message);
    }
  };


  // Load an existing customer into the form
  const edit = (customer) => {
    setEditing(customer.id);

    setForm({
      name: customer.name,
      email: customer.email || "",
      phone: customer.phone || ""
    });

    setOpen(true);
  };


  // DELETE customer
  const remove = async (customer) => {

    if (!confirm(`Delete ${customer.name}?`)) {
      return;
    }

    try {
      await request(
        "customers",
        "DELETE",
        null,
        customer.id
      );

      setMessage("Customer deleted.");

    } catch (error) {
      setMessage(error.message);
    }
  };


  // Define the columns displayed in the customer table
  const columns = [

    {
      key: "id",
      label: "ID"
    },

    {
      key: "name",
      label: "Name",
      render: (row) => (
        <span className="font-medium text-slate-800">
          {row.name}
        </span>
      )
    },

    {
      key: "email",
      label: "Email"
    },

    {
      key: "phone",
      label: "Phone"
    },

    {
      key: "orders",
      label: "Orders"
    },

    {
      key: "spent",
      label: "Total spent",
      render: (row) =>
        `${Number(row.spent || 0).toLocaleString()} AFN`
    },

    {
      key: "actions",
      label: "Actions",

      render: (row) => (
        <div className="flex gap-2">

          <button
            onClick={() => edit(row)}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <Pencil size={16} />
          </button>

          <button
            onClick={() => remove(row)}
            className="rounded-lg p-2 text-red-600 hover:bg-red-50"
          >
            <Trash2 size={16} />
          </button>

        </div>
      )
    }

  ];


  // Display the Customers page
  return (
    <>

      <PageHeader
        title="Customers"
        description="Manage your customer records."

        action={
          <button
            onClick={() => {
              setEditing(null);
              setForm(blank);
              setOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm text-white"
          >
            <Plus size={16} />
            Add customer
          </button>
        }
      />


      {/* Display success or error message */}
      {message && (
        <p className="mb-4 rounded-lg bg-slate-100 p-3 text-sm">
          {message}
        </p>
      )}


      {/* Customer form */}
      {open && (
        <form
          onSubmit={save}
          className="mb-5 grid gap-3 rounded-2xl border bg-white p-5 sm:grid-cols-2"
        >

          <div className="flex justify-between sm:col-span-2">

            <h2 className="font-semibold">
              {editing ? "Edit customer" : "New customer"}
            </h2>

            <button
              type="button"
              onClick={() => setOpen(false)}
            >
              <X size={18} />
            </button>

          </div>


          {/* Generate the form inputs */}
          {[
            ["name", "Full name"],
            ["email", "Email"],
            ["phone", "Phone"]
          ].map(([key, label]) => (

            <label key={key} className="text-sm text-slate-600">

              {label}

              <input
                required={key === "name"}
                type={key === "email" ? "email" : "text"}
                value={form[key]}

                onChange={(event) =>
                  setForm({
                    ...form,
                    [key]: event.target.value
                  })
                }

                className="mt-1 w-full rounded-lg border p-2.5"
              />

            </label>

          ))}


          <button className="w-fit rounded-lg bg-slate-900 px-4 py-2 text-sm text-white">
            Save customer
          </button>

        </form>
      )}


      {/* Customer directory */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

        <div className="border-b p-5">

          <h2 className="font-semibold">
            Customer directory
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            {customers.length} registered customers
          </p>

        </div>


        {/* Show loading indicator or customer table */}
        {loading ? (
          <p className="p-6">Loading...</p>
        ) : (
          <DataTable
            columns={columns}
            rows={customers}
          />
        )}

      </div>

    </>
  );
});

export default Customers;
