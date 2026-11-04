// // Receiving props
// function UserCard(props) {
//   return (
//     <div className="user-card">
//       <h2>{props.name}</h2>
//       <p>{props.email}</p>
//       <span>{props.role}</span>
//     </div>
//   );
// }


// <div className="user-card">
// Using destructuring (industry standard)
// function UserCard({ name, email, role = "Member", age }) {
function UserCard({ name = "Anonymous", age = 0, isActive = false }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Status: {isActive ? 'Active' : 'Inactive'}</p>
    </div>
  );
}

export default UserCard;