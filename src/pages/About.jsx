function About() {
  return (
    <div className="about-page">
      <div className="about-card">
        <h1 className="about-title">About Social Media App</h1>

        <p>
          This is a React-based Social Media App built using Context API,
          LocalStorage and React Router.
        </p>

        <h3>Features</h3>
        <ul>
          <li>Create Posts</li>
          <li>Edit Posts</li>
          <li>Delete Posts</li>
          <li>Like Posts</li>
          <li>Add Comments</li>
          <li>Search Posts</li>
          <li>Dark Mode</li>
          <li>Profile Statistics</li>
        </ul>
      </div>
    </div>
  );
}
export default About;
