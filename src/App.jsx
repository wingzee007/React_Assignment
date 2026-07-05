export default function App() { 
return ( 
<div style={styles.page}> 
{/* TODO 1 (parent): pass a `name` prop to Welcome, e.g. name="Anu" */} 
<Welcome  name = "Anu"/> 
</div> 
); 
} 
// TODO 2 (child): receive the `name` prop and display "Welcome, NAME!" 
function Welcome(props) { 
return ( 
<div style={styles.card}> 
<h2 style={styles.text}>Welcome, {props.name}!</h2> 
</div> 
); 
} 
const styles = { 
page: { fontFamily: "system-ui", padding: 40, textAlign: "center" }, 
card: { display: "inline-block", padding: "20px 32px", borderRadius: 16, background: "#eef2ff" }, 
text: { margin: 0, color: "#333" }, 
};