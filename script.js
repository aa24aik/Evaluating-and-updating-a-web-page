 <script>
       function openMod(id) { 
           const modal = document.getElementById('mod-'+id);
           modal.style.display = 'flex'; 
           // Focus the first interactive element in the modal for accessibility
           setTimeout(() => modal.querySelector('.close-trigger').focus(), 100);
       }
        
       function cls() { 
            document.querySelectorAll('.modal-overlay').forEach(m => m.style.display = 'none'); 
       }
        
       // Close modals on Escape key
       document.addEventListener('keydown', function(event) {
           if (event.key === "Escape") { cls(); }
        });
   </script>