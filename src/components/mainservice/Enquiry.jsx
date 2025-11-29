import React from "react";

const Enquiry = ({setIsPopupOpen}) => {
  return (
    <div
      className="area-outer-wrap popup_outer_wrap fixed z-50 left-[50px] right-[50px] top-[100px] w-auto bg-dark flex items-center justify-center bg-deepPurple"
      data-da-area="enquirypop"
      data-da-registered="1"
      data-da-type="popup"
      data-da-close-btn="yes"
      data-da-close-bg="solid"
      data-da-loader="no"
      data-da-shadow="yes"
      data-da-color="dark"
      data-da-overflow="clip"
      data-da-size="auto"
      data-da-position="center-center"
      data-da-position-h="center"
      data-da-position-v="center"
      data-da-size-full-height="1"
    >
      <div
        id="enquirypop"
        className="et_pb_section popup is-open bg-dark p-6 rounded-lg shadow-lg"
      >
        <div className="et_pb_row mb-6">
          <div className="et_pb_column w-full text-center">
            <p className="text-white text-2xl">
              If you have any queries kindly take a moment to fill up this form, Our
              representatives will contact you shortly.
            </p>
          </div>
        </div>
        <div className="et_pb_row flex flex-wrap">
          <div className="et_pb_column w-1/2">
            <img
              src="https://www.nitsotech.com/wp-content/uploads/enquiry.png"
              alt="enquiry or support"
              title="enquiry"
              className="w-full h-[500px]"
            />
          </div>
          <div className="et_pb_column w-1/2">
            <form
              className="bg-gray-800 p-4 rounded-md shadow-md"
              method="post"
              action="https://www.nitsotech.com/enquiry/"
            >
              <div className="flex flex-wrap -mx-2">
                <div className="w-1/2 px-2 mb-4">
                  <label htmlFor="name" className="block text-white mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="et_pb_contact_name_1"
                    placeholder="Name"
                    className="w-full p-2 rounded border border-gray-600"
                  />
                </div>
                <div className="w-1/2 px-2 mb-4">
                  <label htmlFor="company_name" className="block text-white mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company_name"
                    name="et_pb_contact_company_name_1"
                    placeholder="Company Name"
                    className="w-full p-2 rounded border border-gray-600"
                  />
                </div>
                <div className="w-1/2 px-2 mb-4">
                  <label htmlFor="phone_number" className="block text-white mb-2">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    id="phone_number"
                    name="et_pb_contact_phone_number_1"
                    placeholder="Phone Number"
                    className="w-full p-2 rounded border border-gray-600"
                    pattern="[0-9\s\-]*"
                    title="Only numbers allowed."
                  />
                </div>
                <div className="w-1/2 px-2 mb-4">
                  <label htmlFor="select_software" className="block text-white mb-2">
                    Select Software
                  </label>
                  <select
                    id="select_software"
                    name="et_pb_contact_select_software_1"
                    className="w-full p-2 rounded border border-gray-600"
                  >
                    <option value="">Select Software</option>
                    <option value="Nitso HRMS">Nitso HRMS</option>
                    <option value="Nitso Payroll">Nitso Payroll</option>
                    <option value="Payroll Outsourcing">Payroll Outsourcing</option>
                    <option value="Customize Development">Customize Development</option>
                    <option value="Nitso Asset Management">Nitso Asset Management</option>
                    <option value="Employee Monitoring Software">
                      Employee Monitoring Software
                    </option>
                    <option value="Expense Management Software">
                      Expense Management Software
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="w-1/2 px-2 mb-4">
                  <label htmlFor="email" className="block text-white mb-2">
                    Official Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="et_pb_contact_email_1"
                    placeholder="Official Email Address"
                    className="w-full p-2 rounded border border-gray-600"
                  />
                </div>
                <div className="w-1/2 px-2 mb-4">
                  <label htmlFor="employees" className="block text-white mb-2">
                    Number of Employees
                  </label>
                  <input
                    type="text"
                    id="employees"
                    name="et_pb_contact_employees_1"
                    placeholder="Number of Employees"
                    className="w-full p-2 rounded border border-gray-600"
                  />
                </div>
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="block text-white mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="et_pb_contact_message_1"
                  placeholder="Message"
                  className="w-full p-2 rounded border border-gray-600"
                  rows="4"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
      <button className="da-close-wrap absolute top-2 right-2 text-white" onClick={()=>setIsPopupOpen(false)}>
        ×
      </button>
    </div>
  );
};

export default Enquiry;
