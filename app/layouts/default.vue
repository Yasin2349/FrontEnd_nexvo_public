<template>
  <div class="flex justify-center min-h-screen">
    <div class="flex flex-col w-[100%]  lg:w-[100%] relative h-screen overflow-auto lg:mr-[0%] mr-0 owerfolowContent">
      <Menu />
      <Content/>
      <Footer />
    </div>        
  </div>
</template>

<style>
@media screen and (max-width:1000px) {
  .w-[80%] {
    width: 100% !important;
  }
}
.owerfolowContent::-webkit-scrollbar{
    width: 8px;
    background-color: #020617;
}
.owerfolowContent::-webkit-scrollbar-thumb{
    border-radius: 50px;
    background-color: rgb(243, 243, 255);
}
</style>
