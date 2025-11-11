# Hellblazer Project

## Overview
Hellblazer is a Salesforce Commerce Cloud (SFCC) project designed to provide a seamless e-commerce experience. This project includes a base cartridge for application logic and an integration cartridge for custom API functionalities.

## Project Structure
The project is organized into cartridges, each serving a specific purpose:

- **app_hellblazer**: The main cartridge containing controllers, models, templates, and static assets for the application.
- **int_hellblazer**: The integration cartridge that handles custom API requests.

## Getting Started

### Prerequisites
- Node.js
- Salesforce Commerce Cloud CLI

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd hellblazer
   ```

2. Install dependencies:
   ```
   npm install
   ```

### Running the Project
To run the project locally, use the Salesforce Commerce Cloud CLI to set up your environment and deploy the cartridges.

### Directory Structure
- **cartridges/**: Contains all the cartridges for the project.
  - **app_hellblazer/**: Main application logic.
  - **int_hellblazer/**: Custom API logic.
- **.gitignore**: Specifies files to be ignored by Git.
- **package.json**: Contains project dependencies and scripts.
- **README.md**: Project documentation.

## Usage
- Access the home page at `/home`.
- View product details at `/product/{productId}`.
- Use the API endpoints defined in the `int_hellblazer` cartridge for custom functionalities.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.