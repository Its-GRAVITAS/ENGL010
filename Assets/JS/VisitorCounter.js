(function(){
  // Counts for this site's own path only (/ENGL010/), not the account-wide TOTAL.
  var el=document.getElementById('visits'),u='https://its-gravitas.goatcounter.com/counter/'+encodeURIComponent('/ENGL010/')+'.json';
  function get(q){
    return fetch(u+q).then(function(r){return r.ok?r.json():(r.status===404?{count:'0'}:null)}).then(function(d){return d&&d.count?d.count:null});
  }
  function show(){
    // GoatCounter reads start= as a UTC date, so ask for today's UTC date.
    var day=new Date().toISOString().slice(0,10);
    Promise.all([get('?start='+day),get('')]).then(function(v){
      el.textContent=(v[0]!=null?v[0]:'—')+' today · '+(v[1]!=null?v[1]:'—')+' visitors in total';
    }).catch(function(){});
  }
  show();
})();
