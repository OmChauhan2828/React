import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';

function App() {
  let handleclick = () => {
    console.log('button clicked');
  };



  return (
    <>
      <h1>Welcome to My React Project</h1>
      <Button variant='contained' onClick={handleclick} color='success'>
        Click me
      </Button>
      <Alert severity='success'>The success option is given</Alert>
    </>
  );
}

export default App;