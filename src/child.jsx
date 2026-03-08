import { TeamCard } from "./App"; 

function TeamSection() {
  const members = [
    {
      name: "Omar Ahmed",
      role: "Video Editor",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&fit=crop"
    },
    {
      name: "Ali Hassan",
      role: "Web Developer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&fit=crop"
    },
    {
      name: "Sara Mohamed",
      role: "UI Designer",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&fit=crop"
    },
    {
      name: "Zoz",
      role: "Instructor",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&fit=crop"
    }
  ];

  return (
    <div className="team-section">
      <p style={{ color: "orange", fontWeight: "bold" }}>MEET OUR TEAM</p>
      <h2>Our Creative Team</h2>
      <p>We are a group of creative people working together to build amazing projects.</p>

      <div className="team-container">
        {members.map((member, index) => (
          <TeamCard
            key={index}
            name={member.name}
            role={member.role}
            image={member.image}
          />
        ))}
      </div>
    </div>
  );
}

export default TeamSection;