export default function Profile() {
  return (
    <>
      <h1>Account Settings</h1>

      <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          style={{ borderRadius: "50%" }}
        />
        <div>
          <strong>Marry Doe</strong>
          <p>Marry@gmail.com</p>
        </div>
      </div>

      <p>
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat.
      </p>
    </>
  );
}
