function loadTaskManagment() {
    
    document.getElementById("dynamicly-change-element").innerHTML=  ` <div>
                    <div class="menu-item-holder d-flex f-d-coloumn">
                        <span class="section-title">Quick Action</span>
                        <!-- expandable items below -->
                        <button class="menu-items d-flex">
                            <div class="item-icon-holder d-flex">
                                <div class="item-inner-holder d-flex">
                                    <img src="sideBarAssets/plus.svg" alt="menu-icon" class="menu-icon"/>
                                   <span class="item-name"> New Task </span>
                                </div>
                               
                            </div>
                            
                        </button>
                
                        <button class="menu-items d-flex">
                            <div class="item-icon-holder d-flex">
                                <div class="item-inner-holder d-flex">
                                    <img src="sideBarAssets/filter.svg" alt="menu-icon" class="menu-icon"/>
                                  <span class="item-name"> Filter Tools </span>
                                </div>
                               
                            </div>
                            
                        </button>
                    </div>
                   
                    <div class="menu-item-holder d-flex f-d-coloumn">
                        <span class="section-title">My Task</span>
                        <button id="accordian9" onclick="accordian(this.id)" class="menu-items d-flex f-d-coloumn">
                            <div class="item-icon-holder d-flex">
                                <div class="item-inner-holder d-flex">
                                    <img src="sideBarAssets/watch.svg" alt="menu-icon" class="menu-icon"/>
                                  <span class="item-name"> Due Today </span>
                                </div>
                               
                                <img src="sideBarAssets/chevron-right-svgrepo-com.svg" alt="chev" class="menu-icon-chev"/>
                            </div>
                            <ul id="accordian" class="sub-menu-items">
                            <li class="micro-items"> Due today </li>
                            <li class="micro-items"> Meetings </li>
                            <li class="micro-items"> Client 1 to 1 </li>
                           
                            </ul>
                        </button>
                
                        <button id="accordian10" onclick="accordian(this.id)" class="menu-items d-flex f-d-coloumn">
                            <div class="item-icon-holder d-flex">
                                <div class="item-inner-holder d-flex">
                                    <img src="sideBarAssets/progress.svg" alt="menu-icon" class="menu-icon"/>
                                  <span class="item-name"> In Progress </span>
                                </div>
                               
                                <img src="sideBarAssets/chevron-right-svgrepo-com.svg" alt="chev" class="menu-icon-chev"/>
                            </div>
                             <ul id="accordian" class="sub-menu-items">
                            <li class="micro-items">Implement User Auth </li>
                            <li class="micro-items"> Data Migration </li>
                            
                           
                            </ul>
                        </button>
                
                        <button id="accordian11" onclick="accordian(this.id)" class="menu-items d-flex f-d-coloumn">
                            <div class="item-icon-holder d-flex">
                                <div class="item-inner-holder d-flex">
                                    <img src="sideBarAssets/completed.svg" alt="menu-icon" class="menu-icon"/>
                                  <span class="item-name"> Completed </span>
                                </div>
                               
                                <img src="sideBarAssets/chevron-right-svgrepo-com.svg" alt="chev" class="menu-icon-chev"/>
                            </div>
                            <ul id="accordian" class="sub-menu-items">
                            <li class="micro-items"> Fix Bug </li>
                            <li class="micro-items"> Update Meetings </li>
                            <li class="micro-items"> Code Review </li>
                           
                            </ul>
                        </button>
                    </div>
                    <div class="menu-item-holder d-flex f-d-coloumn">
                        <span class="section-title">Other</span>
                        <!-- expandable items below -->
                        <button id="accordian12" onclick="accordian(this.id)" class="menu-items d-flex f-d-coloumn">
                            <div class="item-icon-holder d-flex">
                                <div class="item-inner-holder d-flex">
                                    <img src="sideBarAssets/flag.svg" alt="menu-icon" class="menu-icon"/>
                                   <span class="item-name"> Priority Task </span>
                                </div>
                               
                                <img src="sideBarAssets/chevron-right-svgrepo-com.svg" alt="chev" class="menu-icon-chev"/>
                            </div>
                            <ul id="accordian" class="sub-menu-items">
                            <li class="micro-items"> Assignment </li>
                            <li class="micro-items"> Update Code </li>
                            <li class="micro-items"> Code Review </li>
                           
                            </ul>
                        </button>
                
                        <button id="accordian13" onclick="accordian(this.id)" class="menu-items d-flex f-d-coloumn">
                            <div class="item-icon-holder d-flex">
                                <div class="item-inner-holder d-flex">
                                    <img src="sideBarAssets/todo.svg" alt="menu-icon" class="menu-icon"/>
                                 <span class="item-name"> Archived </span>
                                </div>
                               
                                <img src="sideBarAssets/chevron-right-svgrepo-com.svg" alt="chev" class="menu-icon-chev"/>
                            </div>
                            <ul id="accordian" class="sub-menu-items">
                            <li class="micro-items"> Update Code </li>
                            <li class="micro-items"> xyz task </li>
                           
                            </ul>
                        </button>
                    </div>
                </div>`;
    
  };






