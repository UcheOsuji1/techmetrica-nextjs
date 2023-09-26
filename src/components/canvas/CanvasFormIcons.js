import './CanvasFormIcons.css';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../../../src/services/apiClient.js';
import SleepImage from '../../Assets/Sleep.png';
import Canvas from './Canvas.js';
import userApiClient from '../../services/userApiClient';

export default function CanvasFormIcons({ selectedForm, setSelectedForm }) {
  const [data, setData] = useState([]);
  const today = new Date().toLocaleDateString();
  const [serverError, setServerError] = useState(null);

  const handleButtonClick = (form) => {
    setSelectedForm(form);
  };

  useEffect(() => {
    const fetchItems = async () => {
      const response = await userApiClient.getAllForms();
      if (response.data.error) {
        console.error('Error fetching items:', response.data.error);
        setServerError(response.data.error);
        setData([]); // Set data to an empty array when there's an error
      } else {
        setData(response.data.data);
      }
    };
  
    fetchItems();
  }, []);
  

  return (
    <div className='form'>
      {serverError ? (
        <div className="error-message">{serverError}</div>
      ) : data.length === 0 ? (
        <div className="no-forms">
          <p>No forms available. Please check back in a little bit</p>
          <img src={SleepImage} alt="No forms available" />
        </div>
      ) : (
        <table className='styled-table'>
          <thead className='Header'>
            <tr>
              <th className='Table-Header'>Name</th>
              <th className='Table-Header'># of Questions</th>
              <th className='Table-Header'>Taken?</th>
              <th className='Table-Header'>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.question.length}</td>
                <td>{item.hasTaken ? 'Yes' : 'No'}</td>
                <td>
                  <Link to={`/Form/${item.id}`}>
                    <button
                      className="Form-Button"
                      onClick={() => handleButtonClick(item)}
                    >
                      Take
                    </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
  
  
}
