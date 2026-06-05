import Navbar from "../components/Navbar";

export function AboutUs() {
  const teamMembers = [
    { name: "Samir Bharati", role: "Team member 1", img: "/images/Samir.png" },
    { name: "Asmita Mhetre", role: "Team member 2", img: "/images/Asmita.jpeg" },
    { name: "Rushikesh Dhawan", role: "Team member 3", img: "/images/Rushikesh.jpeg" },
  ];

  return (
    <>
      <Navbar />
      <div style={{
        minHeight: "100vh",
        paddingTop: "120px",
        paddingBottom: "4rem",
        background: "radial-gradient(circle at top right, rgba(67, 97, 238, 0.1), transparent 40%), radial-gradient(circle at bottom left, rgba(16, 185, 129, 0.1), transparent 40%)"
      }}>
        <div className="container">
          {/* About Our Team Section */}
          <div className="glass-card animate-fade-in" style={{ marginBottom: "4rem", textAlign: "center" }}>
            <h2 style={{ fontSize: "2.5rem", marginBottom: "1.5rem" }}>About Our Team</h2>
            <p style={{ color: "var(--text-muted)", lineHeight: "1.8", fontSize: "1.1rem", maxWidth: "800px", margin: "0 auto" }}>
              We are a passionate team of developers dedicated to revolutionizing sports development through technology.
              Our mission is to create a comprehensive platform that connects players, coaches, and administrators,
              fostering a transparent and efficient ecosystem for talent growth. Each member brings unique expertise
              and a shared love for sports to build YuvaKreedaVikasa.
            </p>
          </div>

          {/* Meet Our Team Section */}
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h3 style={{ textAlign: "center", marginBottom: "3rem", fontSize: "2rem" }}>Meet Our Team</h3>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "2rem",
              justifyContent: "center"
            }}>
              {teamMembers.map((member, index) => (
                <div key={index} className="glass-card feature-card" style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  padding: "2rem"
                }}>
                  <div style={{
                    width: "150px",
                    height: "150px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "3px solid var(--primary)",
                    boxShadow: "0 0 20px rgba(67, 97, 238, 0.3)",
                    marginBottom: "1.5rem"
                  }}>
                    <img
                      src={member.img}
                      alt={member.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/150/1e293b/94a3b8?text=" + member.name.charAt(0);
                      }}
                    />
                  </div>
                  <h5 style={{ fontSize: "1.25rem", fontWeight: "700", marginBottom: "0.5rem" }}>{member.name}</h5>
                  <p style={{ color: "var(--accent)", fontWeight: "600" }}>{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AboutUs;
