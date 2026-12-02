# File exchange 2026-12-02 (real Excel for the web, P0): a sheet's <dataValidations> block is kept as raw XML from the opened file.
# Excel writes xr:uid="{...}" on each <dataValidation>; the block was written back into a worksheet that does not declare xmlns:xr,
# so the saved file was not namespace-well-formed (Excel would have to repair it). Prefixed attributes (other than xmlns) are dropped
# when the block is read; the rule itself (type, operator, sqref, formulas, messages) is unchanged.
rep('if(dv&&!/^<\\w+:/.test(dv[0]))sh.dv=dv[0];',
    'if(dv&&!/^<\\w+:/.test(dv[0]))sh.dv=dv[0].replace(/\\s(?!xmlns)[A-Za-z_][\\w.-]*:[A-Za-z_][\\w.-]*="[^"]*"/g,"");')
