import React, { useState } from "react";

export const Team = () => {
  const teamMembers = [
    {
      name: "Abdul",
      position: "Director",
      image: "/team1.png", 
      number: "7563843040",
      email: "support@companyname.in",
      description: "30 years of experience in the operations field",
    },
    {
      name: "Abdul",
      position: "IT Head & Infra",
      image: "/team2.png",
      number: "7563843040",
      email: "support@companyname.in",
      description:
        "15 years of experience in information technology and infrastructure",
    },
    {
      name: "Abdul",
      position: "Marketing Field",
      image: "/team3.png",
      number: "7563843040",
      email: "support@companyname.in",
      description: "10 years of experience in the marketing field",
    },
    {
      name: "Abdul",
      position: "Sr. Content Writer & HR Operations",
      image: "/team4.png",
      number: "7563843040",
      email: "support@companyname.in",
      description:
        "Sr. Content writer with more than 9 years of HR operations experience",
    },
  ];

  const [visibleMember, setVisibleMember] = useState(null);

  const toggleDetails = (index) => {
    setVisibleMember(visibleMember === index ? null : index);
  };

  return (
    <section id="team" className="bg-gray-100 py-16">
      <div className="container mx-auto text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">Our Team</h2>
        <p className="text-gray-500 mt-2">Meet the professionals behind our success</p>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 text-center transform transition duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden ring-4 ring-purple-300 shadow-md">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-4">
                <h4 className="text-xl font-semibold text-gray-800">{member.name}</h4>
                <span className="text-sm text-purple-600">{member.position}</span>

                {visibleMember === index && (
                  <div
                    className="mt-4 animate__animated animate__fadeIn animate__faster"
                  >
                    <p className="text-gray-700 font-medium">📞 {member.number}</p>
                    <p className="text-gray-700">✉ {member.email}</p>
                    <p className="text-gray-600 mt-2 text-sm">{member.description}</p>
                  </div>
                )}

                <button
                  onClick={() => toggleDetails(index)}
                  className="mt-5 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition duration-300"
                >
                  {visibleMember === index ? "View Less" : "View More"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
