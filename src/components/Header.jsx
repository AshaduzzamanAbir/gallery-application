import React from "react";

const Header = () => {
  return (
    <header class="flex items-center justify-between flex-wrap bg-gray-800 py-4 w-full">
      <div class="flex-shrink-0 ml-6">
        <a href="#">
          <i class="fas fa-drafting-compass fa-2x text-yellow-500"></i>
          <span class="ml-1 text-3xl text-blue-200 font-semibold">
            WebCraft
          </span>
        </a>
      </div>

      <button
        id="nav-toggle"
        class="md:hidden p-2 mr-4 ml-6 my-2 border rounded border-gray-600 text-blue-200 hover:border-blue-200"
      >
        <i class="fas fa-bars fa-2x"></i>
      </button>

      <div class="pl-6 w-full md:w-auto hidden md:block" id="nav-content">
        <ul class="md:flex">
          <li class="mr-6 p-1 md:border-b-2 border-yellow-500">
            <a class="text-blue-200 cursor-default" href="#">
              Home
            </a>
          </li>
          <li class="mr-6 p-1">
            <a class="text-white hover:text-blue-300" href="#">
              Services
            </a>
          </li>
          <li class="mr-6 p-1">
            <a class="text-white hover:text-blue-300" href="#">
              Projects
            </a>
          </li>
          <li class="mr-6 p-1">
            <a class="text-white hover:text-blue-300" href="#">
              Team
            </a>
          </li>
          <li class="mr-6 p-1">
            <a class="text-white hover:text-blue-300" href="#">
              About
            </a>
          </li>
          <li class="mr-6 p-1">
            <a class="text-white hover:text-blue-300" href="#">
              Contacts
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
