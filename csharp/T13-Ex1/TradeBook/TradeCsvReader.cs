namespace TradeBook;

public record BadRow(int Line, string Reason);

public record ReadResult(List<Trade> Trades, List<BadRow> BadRows)
{
    /// <summary>STEP 5 · The sum of CalculateNotional() over all valid trades.</summary>
    public decimal TotalNotional() => throw new NotImplementedException("TODO STEP 5");
}

/// <summary>
/// T13-Ex1 · STEP 4 · Read trades.csv (header: Id,Type,Counterparty,Volume,Price,TradeDate,FreightPerUnit).
///   - Use TryParse (decimal.TryParse, DateOnly.TryParseExact "yyyy-MM-dd", invariant culture). Never let one bad row stop the file.
///   - Skip and report every bad row: Line is the 1-based line number in the file (the header is line 1);
///     Reason says what is wrong and names the column, e.g. "Volume 'abc' is not a number".
///   - Type is "Physical" or "Financial"; anything else (or empty) is a bad row.
/// </summary>
public static class TradeCsvReader
{
    public static ReadResult Read(string path)
    {
        throw new NotImplementedException("TODO STEP 4");
    }
}
