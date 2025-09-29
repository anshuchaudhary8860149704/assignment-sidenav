function loadDashBorad() {
    
        document.getElementById("dynamicly-change-element").innerHTML=  `<div>
        <div class="menu-item-holder d-flex f-d-coloumn">
            <span class="section-title">Dashboard Types</span>
            <button class="menu-items d-flex over-view">
                <img src="sideBarAssets/eye.svg" alt="menu-icon" class="menu-icon"/>
               <span class="item-name"  >Overview</span>
            </button>
            <!-- expandable items below -->
            <button id="accordian1" onclick="accordian(this.id)" class="menu-items d-flex f-d-coloumn">
                <div class="item-icon-holder d-flex">
                    <div class="item-inner-holder d-flex">
                        <img src="sideBarAssets/layout-16-svgrepo-com.svg" alt="menu-icon" class="menu-icon"/>
                        <span class="item-name">Executive Summary</span>
                    </div>
                   
                    <img src="sideBarAssets/chevron-right-svgrepo-com.svg" alt="chev" class="menu-icon-chev"/>
                </div>
                <ul id="accordian" class="sub-menu-items">
                <li class="micro-items"> Revenue Overview </li>
                <li class="micro-items"> key Perfomace Indicator </li>
                <li class="micro-items"> Stratigic Goal Progress </li>
                <li class="micro-items"> Department Highlights </li>
                </ul>
                
            </button>
    
            <button id="accordian2" onclick="accordian(this.id)" class="menu-items d-flex f-d-coloumn">
                <div class="item-icon-holder d-flex">
                    <div class="item-inner-holder d-flex">
                        <img src="sideBarAssets/bars.svg" alt="menu-icon" class="menu-icon"/>
                        <span class="item-name">Operations Dashboard</span>
                    </div>
                   
                    <img src="sideBarAssets/chevron-right-svgrepo-com.svg" alt="chev" class="menu-icon-chev"/>
                </div>
                 <ul id="accordian" class="sub-menu-items">
                <li class="micro-items"> Project Timeline </li>
                <li class="micro-items"> Resource Allocation </li>
                <li class="micro-items"> Key Performace </li>
                <li class="micro-items"> Department Highlights </li>
                </ul>
            </button>
    
            <button id="accordian3" onclick="accordian(this.id)" class="menu-items d-flex f-d-coloumn">
                <div class="item-icon-holder d-flex">
                    <div class="item-inner-holder d-flex">
                        <img src="sideBarAssets/growth.svg" alt="menu-icon" class="menu-icon"/>
                       <span class="item-name"> Financial Dashboard </span>
                    </div>
                   
                    <img src="sideBarAssets/chevron-right-svgrepo-com.svg" alt="chev" class="menu-icon-chev"/>
                </div>
                 <ul id="accordian" class="sub-menu-items">
                <li class="micro-items"> Project Timeline </li>
                <li class="micro-items"> Resource Allocation </li>
                <li class="micro-items"> Key Performace </li>
                <li class="micro-items"> Department Highlights </li>
                </ul>
            </button>
        </div>
       
        <div class="menu-item-holder d-flex f-d-coloumn">
            <span class="section-title">Report Summaries</span>
            <button id="accordian4" onclick="accordian(this.id)" class="menu-items d-flex f-d-coloumn">
                <div class="item-icon-holder d-flex">
                    <div class="item-inner-holder d-flex">
                        <img src="sideBarAssets/clip-board.svg" alt="menu-icon" class="menu-icon"/>
                       <span class="item-name"> Weekly Reports </span>
                    </div>
                   
                    <img src="sideBarAssets/chevron-right-svgrepo-com.svg" alt="chev" class="menu-icon-chev"/>
                </div>
                <ul id="accordian" class="sub-menu-items">
                <li class="micro-items"> Budget vs Actual </li>
                <li class="micro-items"> Cash Flow </li>
                <li class="micro-items"> Expense Breakdown </li>
                <li class="micro-items"> Profit and loss </li>
                </ul>
            </button>
    
            <button id="accordian5" onclick="accordian(this.id)" class="menu-items d-flex f-d-coloumn">
                <div class="item-icon-holder d-flex">
                    <div class="item-inner-holder d-flex">
                        <img src="sideBarAssets/star.svg" alt="menu-icon" class="menu-icon"/>
                       <span class="item-name"> Monthly Insights </span>
                    </div>
                   
                    <img src="sideBarAssets/chevron-right-svgrepo-com.svg" alt="chev" class="menu-icon-chev"/>
                </div>
                 <ul id="accordian" class="sub-menu-items">
                <li class="micro-items"> Project Timeline </li>
                <li class="micro-items"> Resource Allocation </li>
                <li class="micro-items"> Key Performace </li>
                <li class="micro-items"> Department Highlights </li>
                </ul>
            </button>
    
            <button id="accordian6" onclick="accordian(this.id)" class="menu-items d-flex f-d-coloumn">
                <div class="item-icon-holder d-flex">
                    <div class="item-inner-holder d-flex">
                        <img src="sideBarAssets/eye.svg" alt="menu-icon" class="menu-icon"/>
                       <span class="item-name"> Quatrely Analysis </span>
                    </div>
                   
                    <img src="sideBarAssets/chevron-right-svgrepo-com.svg" alt="chev" class="menu-icon-chev"/>
                </div>
                <ul id="accordian" class="sub-menu-items">
                <li class="micro-items"> Project Timeline </li>
                <li class="micro-items"> Resource Allocation </li>
                <li class="micro-items"> Key Performace </li>
                <li class="micro-items"> Department Highlights </li>
                </ul>
            </button>
        </div>
        <div class="menu-item-holder d-flex f-d-coloumn">
            <span class="section-title">Business Intelligence</span>
            <!-- expandable items below -->
            <button id="accordian7" onclick="accordian(this.id)" class="menu-items d-flex f-d-coloumn">
                <div class="item-icon-holder d-flex">
                    <div class="item-inner-holder d-flex">
                        <img src="sideBarAssets/bars.svg" alt="menu-icon" class="menu-icon"/>
                       <span class="item-name"> Perfomace Metrics </span>
                    </div>
                   
                    <img src="sideBarAssets/chevron-right-svgrepo-com.svg" alt="chev" class="menu-icon-chev"/>
                </div>
                 <ul id="accordian" class="sub-menu-items">
                <li class="micro-items"> Bussiness </li>
                <li class="micro-items"> Time Frame </li>
                <li class="micro-items"> Key Data </li>
                <li class="micro-items"> Market Report </li>
                </ul>
            </button>
    
            <button id="accordian8" onclick="accordian(this.id)" class="menu-items d-flex f-d-coloumn">
                <div class="item-icon-holder d-flex">
                    <div class="item-inner-holder d-flex">
                        <img src="sideBarAssets/growth.svg" alt="menu-icon" class="menu-icon"/>
                      <span class="item-name"> Predictive analytis </span>
                    </div>
                   
                    <img src="sideBarAssets/chevron-right-svgrepo-com.svg" alt="chev" class="menu-icon-chev"/>
                </div>
                <ul id="accordian" class="sub-menu-items">
                <li class="micro-items"> Project Timeline </li>
                <li class="micro-items"> Resource Allocation </li>
                <li class="micro-items"> Key Performace </li>
                <li class="micro-items"> Department Highlights </li>
                </ul>
            </button>
        </div>
    </div>`;
        
      };

    
   



