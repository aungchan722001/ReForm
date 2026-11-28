document.addEventListener("DOMContentLoaded",()=>{
  const menu=document.querySelector(".menu-toggle");
  const nav=document.querySelector(".main-nav");
  if(menu&&nav){
    menu.addEventListener("click",()=>{
      const open=nav.classList.toggle("open");
      menu.setAttribute("aria-expanded",String(open));
      menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");
    });
    nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded","false");
    }));
  }

  const year=document.getElementById("year");
  if(year)year.textContent=new Date().getFullYear();

  // Portfolio category filters.
  const filterButtons=[...document.querySelectorAll(".filter-btn")];
  const portfolioItems=[...document.querySelectorAll(".portfolio-item")];
  filterButtons.forEach(button=>button.addEventListener("click",()=>{
    filterButtons.forEach(item=>item.classList.toggle("active",item===button));
    const filter=button.dataset.filter;
    portfolioItems.forEach(item=>item.classList.toggle(
      "is-hidden",filter!=="all"&&item.dataset.category!==filter
    ));
  }));

  // The enquiry/thank-you choice is shared by every page and survives navigation.
  const ENQUIRY_STATE_KEY="reformStudioEnquiryView";
  const getEnquiryView=()=>{
    try{return localStorage.getItem(ENQUIRY_STATE_KEY)||"form";}
    catch(error){return "form";}
  };
  const setEnquiryView=(view)=>{
    try{localStorage.setItem(ENQUIRY_STATE_KEY,view);}
    catch(error){}
    renderEnquiryView(view);
  };
  function renderEnquiryView(view){
    const formState=document.getElementById("enquiryFormState");
    const thankYouState=document.getElementById("thankYouState");
    if(!formState||!thankYouState)return;
    const showThanks=view==="thanks";
    formState.hidden=showThanks;
    thankYouState.hidden=!showThanks;
  }

  const form=document.getElementById("inquiryForm");
  if(form){
    renderEnquiryView(getEnquiryView());
    form.addEventListener("submit",event=>{
      event.preventDefault();
      if(!form.reportValidity())return;
      const formData=Object.fromEntries(new FormData(form).entries());
      formData.submittedAt=new Date().toISOString();
      try{
        const saved=JSON.parse(localStorage.getItem("reformStudioEnquiries")||"[]");
        saved.push(formData);
        localStorage.setItem("reformStudioEnquiries",JSON.stringify(saved));
      }catch(error){}
      form.reset();
      setEnquiryView("thanks");
      document.getElementById("thankYouState")?.scrollIntoView({behavior:"smooth",block:"center"});
    });
  }

  const moreProjectsBtn=document.getElementById("moreProjectsBtn");
  if(moreProjectsBtn){
    moreProjectsBtn.addEventListener("click",()=>{
      const formElement=document.getElementById("inquiryForm");
      if(formElement)formElement.reset();
      setEnquiryView("form");
      document.getElementById("enquiryPanel")?.scrollIntoView({behavior:"smooth",block:"center"});
    });
  }
  const noMoreProjectsBtn=document.getElementById("noMoreProjectsBtn");
  if(noMoreProjectsBtn){
    noMoreProjectsBtn.addEventListener("click",()=>{
      // Keep the thank-you screen as the selected view, including after page navigation.
      setEnquiryView("thanks");
    });
  }

  const revealTargets=document.querySelectorAll(
    ".service-card,.portfolio-item,.approach-point,.process-steps>div"
  );
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12});
    revealTargets.forEach(el=>{
      el.classList.add("reveal");
      observer.observe(el);
    });
  }
});