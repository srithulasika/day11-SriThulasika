const defaults={
    theme:"light",
    language:"English",
    display:{
        fontSize: 14,
        layout:"grid"
    }
};

const userSettings={
    theme:"dark",
    display:{
        fontSize:15,
    }
}

const newSettings={...defaults,...userSettings, display:{...defaults.display,...userSettings.display}};

console.log(defaults);
console.log(userSettings);
console.log(newSettings);