
import { FaCloud, FaServer, FaDatabase, FaCogs, FaRobot, FaCube, FaRegLightbulb, FaLock } from 'react-icons/fa';

const azureServices = [
  {
    name: 'Azure App Service',
    description: 'Host web apps, RESTful APIs, and mobile back ends in Azure.',
    icon: <FaCloud />
  },
  {
    name: 'Azure Functions',
    description: 'Event-driven serverless compute platform.',
    icon: <FaRegLightbulb />
  },
  {
    name: 'Azure Storage',
    description: 'Durable, scalable cloud storage for data, files, and objects.',
    icon: <FaDatabase />
  },
  {
    name: 'Azure SQL Database',
    description: 'Managed relational SQL database as a service.',
    icon: <FaServer />
  },
  {
    name: 'Azure Cosmos DB',
    description: 'Globally distributed, multi-model database service.',
    icon: <FaCube />
  },
  {
    name: 'Azure Virtual Machines',
    description: 'Provision Windows and Linux VMs in seconds.',
    icon: <FaCogs />
  },
  {
    name: 'Azure Kubernetes Service',
    description: 'Managed Kubernetes container orchestration.',
    icon: <FaLock />
  },
  {
    name: 'Azure Cognitive Services',
    description: 'APIs for AI, machine learning, and cognitive intelligence.',
    icon: <FaRobot />
  }
];

function AzureServices() {
  return (
    <div className="azure-services-container">
      <div className="azure-services-hero">
        <h1>Azure Services</h1>
        <p>Explore the power of Microsoft Azure with a suite of cloud services for every need.</p>
      </div>
      <div className="azure-services-list">
        {azureServices.map((service, idx) => (
          <div key={idx} className="azure-service-card">
            <div className="azure-service-icon">{service.icon}</div>
            <h2>{service.name}</h2>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AzureServices;
